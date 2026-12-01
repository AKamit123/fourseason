import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class FreeAiImageProvider {
  private readonly logger = new Logger(FreeAiImageProvider.name);

  private buildPrompt(payload: {
    prompt: string;
    instructions?: string;
    visualTheme?: string;
    itemDetails?: Array<{ id: string; name: string; theme?: string; coverImage?: string; category?: string }>;
  }): string {
    const itemsDesc = (payload.itemDetails || [])
      .map((i) => `${i.name}${i.category ? ` (${i.category})` : ''}`)
      .join(', ');

    return [
      'Photorealistic luxury Dubai wedding ballroom concept photograph,',
      itemsDesc ? `featuring ${itemsDesc},` : payload.prompt,
      `visual theme: ${payload.visualTheme || 'Royal Luxury'},`,
      payload.instructions ? `${payload.instructions},` : '',
      'warm architectural lighting, crystal chandeliers, rich floral arrangements, editorial 8k photography',
    ]
      .filter(Boolean)
      .join(' ')
      .slice(0, 600);
  }

  private saveImageBuffer(buf: Buffer, ext: string): string {
    const outDir = path.join(__dirname, '..', '..', '..', 'uploads', 'ai');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const filename = `${randomUUID()}${ext}`;
    fs.writeFileSync(path.join(outDir, filename), buf);
    return `/uploads/ai/${filename}`;
  }

  private async tryHuggingFace(prompt: string): Promise<{ buf: Buffer; ext: string; model: string } | null> {
    const token = (process.env.HF_API_TOKEN || '').trim();
    if (!token || token.startsWith('your_')) return null;

    const model = (process.env.HF_IMAGE_MODEL || 'black-forest-labs/FLUX.1-schnell').trim();
    const endpoint = `https://router.huggingface.co/hf-inference/models/${model}`;

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputs: prompt }),
      signal: AbortSignal.timeout(45000),
    });

    if (!resp.ok) {
      const err = await resp.text().catch(() => '');
      this.logger.warn(`Hugging Face ${resp.status}: ${err.slice(0, 160)}`);
      return null;
    }

    const ct = resp.headers.get('content-type') || '';
    const buf = Buffer.from(await resp.arrayBuffer());
    if (!ct.startsWith('image/') || buf.length < 5000) {
      return null;
    }

    return { buf, ext: ct.includes('png') ? '.png' : '.jpg', model };
  }

  private async tryPollinations(prompt: string): Promise<{ buf: Buffer; ext: string; model: string }> {
    const seed = Math.floor(Math.random() * 999999);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=768&nologo=true&seed=${seed}`;

    const resp = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(45000),
    });

    if (!resp.ok) {
      throw new Error(`Pollinations API ${resp.status}`);
    }

    const ct = resp.headers.get('content-type') || '';
    const buf = Buffer.from(await resp.arrayBuffer());
    if (!ct.startsWith('image/') || buf.length < 5000) {
      throw new Error(`Pollinations returned non-image (${ct}, ${buf.length} bytes)`);
    }

    return {
      buf,
      ext: ct.includes('png') ? '.png' : '.jpg',
      model: 'pollinations-flux',
    };
  }

  async generateImage(payload: {
    prompt: string;
    instructions?: string;
    visualTheme?: string;
    aspectRatio?: string;
    itemDetails?: Array<{ id: string; name: string; theme?: string; coverImage?: string; category?: string }>;
  }) {
    const prompt = this.buildPrompt(payload);
    const itemThumbs = (payload.itemDetails || []).map((i) => i.coverImage).filter(Boolean) as string[];

    const hf = await this.tryHuggingFace(prompt).catch((e) => {
      this.logger.warn(`Hugging Face failed: ${e.message}`);
      return null;
    });

    if (hf) {
      const resultUrl = this.saveImageBuffer(hf.buf, hf.ext);
      return {
        resultUrl,
        thumbnailUrls: [resultUrl, ...itemThumbs].slice(0, 4),
        provider: `Hugging Face (${hf.model})`,
        providerModel: hf.model,
        rawResponse: {
          engine: 'huggingface_inference',
          prompt,
          synthesizedFromItems: (payload.itemDetails || []).map((i) => i.name),
        },
      };
    }

    const poll = await this.tryPollinations(prompt);
    const resultUrl = this.saveImageBuffer(poll.buf, poll.ext);
    return {
      resultUrl,
      thumbnailUrls: [resultUrl, ...itemThumbs].slice(0, 4),
      provider: 'Pollinations AI (Free Flux Engine)',
      providerModel: poll.model,
      rawResponse: {
        engine: 'pollinations_free',
        prompt,
        synthesizedFromItems: (payload.itemDetails || []).map((i) => i.name),
      },
    };
  }
}

