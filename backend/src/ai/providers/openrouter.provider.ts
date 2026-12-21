import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class OpenRouterProvider {
  private readonly logger = new Logger(OpenRouterProvider.name);

  isConfigured(): boolean {
    const key = (process.env.OPENROUTER_API_KEY || '').trim();
    return Boolean(key && !key.startsWith('your_') && key !== 'placeholder');
  }

  private resolveLocalAssetPath(coverImage?: string): string | null {
    if (!coverImage || coverImage.startsWith('http')) return null;
    const rel = coverImage.replace(/^\/+/, '').replace(/\//g, path.sep);
    const candidates = [
      path.join(process.cwd(), '..', 'frontend', 'public', rel),
      path.join(process.cwd(), 'dist', rel),
      path.join(__dirname, '..', '..', '..', rel),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
    return null;
  }

  async generateImage(payload: {
    prompt: string;
    instructions?: string;
    visualTheme?: string;
    aspectRatio?: string;
    itemDetails?: Array<{ id: string; name: string; theme?: string; coverImage?: string; category?: string }>;
  }) {
    const apiKey = (process.env.OPENROUTER_API_KEY || '').trim();
    if (!apiKey) {
      throw new Error('OPENROUTER_API_KEY is not configured');
    }

    const model = (process.env.OPENROUTER_IMAGE_MODEL || 'black-forest-labs/flux.2-klein-4b').trim();
    const itemsDesc = (payload.itemDetails || [])
      .map((i) => `- ${i.name}${i.category ? ` (${i.category})` : ''}`)
      .join('\n');

    const fullPrompt = [
      'Create a single photorealistic luxury Dubai wedding ballroom concept photograph combining ALL of the following selected decor inventory items into one cohesive venue scene:',
      itemsDesc || payload.prompt,
      `Visual Theme: ${payload.visualTheme || 'Royal Luxury'}.`,
      payload.instructions ? `Special Styling Instructions: ${payload.instructions}` : '',
      'Preserve realistic proportions, warm architectural lighting, crystal chandeliers, and editorial luxury photography quality.',
    ]
      .filter(Boolean)
      .join('\n');

    let imgUrl: string | undefined;
    let referenceImagesAttached = 0;

    // 1. Collect up to 4 selected reference photos first so we preserve EXACT inventory items
    const contentParts: any[] = [];
    const refItems = (payload.itemDetails || []).slice(0, 4);
    for (const item of refItems) {
      const localPath = this.resolveLocalAssetPath(item.coverImage);
      if (!localPath) continue;
      try {
        const buf = fs.readFileSync(localPath);
        const ext = path.extname(localPath).toLowerCase();
        const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
        contentParts.push({
          type: 'image_url',
          image_url: { url: `data:${mime};base64,${buf.toString('base64')}` },
        });
      } catch (e: any) {
        this.logger.warn(`Could not read reference image ${localPath}: ${e.message}`);
      }
    }
    referenceImagesAttached = contentParts.length;

    if (referenceImagesAttached > 0) {
      const mergePrompt = [
        'STRICT INVENTORY PRESERVATION: Combine and merge the EXACT physical decor items, colors, arches, stages, signage, centerpieces, and furniture shown in the attached reference photos into ONE cohesive photorealistic event venue photograph.',
        itemsDesc || payload.prompt,
        `Visual Theme: ${payload.visualTheme || 'Luxury Event'}.`,
        payload.instructions ? `Special Styling Instructions: ${payload.instructions}` : '',
        'Do NOT replace the attached items with unrelated generic props. Preserve their exact design, structure, and color palette.',
      ]
        .filter(Boolean)
        .join('\n');

      const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash-image',
          messages: [{ role: 'user', content: [{ type: 'text', text: mergePrompt }, ...contentParts] }],
          modalities: ['image', 'text'],
        }),
        signal: AbortSignal.timeout(45000),
      });
      if (resp.ok) {
        const json: any = await resp.json();
        const msg = json?.choices?.[0]?.message;
        imgUrl =
          msg?.images?.[0]?.image_url?.url ||
          (Array.isArray(msg?.content)
            ? msg.content.find((p: any) => p?.type === 'image_url' && p?.image_url?.url)?.image_url?.url
            : undefined);
      }
    }

    // 2. Fallback to /v1/images (black-forest-labs/flux.2-klein-4b) if no reference images or merge failed
    if (!imgUrl) {
      const imgEndpointResp = await fetch('https://openrouter.ai/api/v1/images', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          prompt: fullPrompt,
          response_format: 'url',
        }),
        signal: AbortSignal.timeout(45000),
      });

      if (imgEndpointResp.ok) {
        const imgJson: any = await imgEndpointResp.json();
        imgUrl = imgJson?.data?.[0]?.url || (imgJson?.data?.[0]?.b64_json ? `data:image/png;base64,${imgJson.data[0].b64_json}` : undefined);
      } else {
        const errText = await imgEndpointResp.text().catch(() => '');
        throw new Error(`OpenRouter API ${imgEndpointResp.status}: ${errText.slice(0, 220)}`);
      }
    }

    if (!imgUrl) {
      throw new Error('OpenRouter response did not include generated image');
    }

    let buf: Buffer;
    let ext = '.png';
    if (imgUrl.startsWith('data:')) {
      const match = imgUrl.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (!match) throw new Error('Invalid base64 image data from OpenRouter');
      ext = match[1].includes('jpeg') || match[1].includes('jpg') ? '.jpg' : '.png';
      buf = Buffer.from(match[2], 'base64');
    } else {
      const imgResp = await fetch(imgUrl, { signal: AbortSignal.timeout(20000) });
      buf = Buffer.from(await imgResp.arrayBuffer());
      const ct = imgResp.headers.get('content-type') || '';
      ext = ct.includes('jpeg') || ct.includes('jpg') ? '.jpg' : '.png';
    }

    const outDir = path.join(__dirname, '..', '..', '..', 'uploads', 'ai');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const filename = `${randomUUID()}${ext}`;
    fs.writeFileSync(path.join(outDir, filename), buf);

    const resultUrl = `/uploads/ai/${filename}`;
    return {
      resultUrl,
      thumbnailUrls: [resultUrl, ...(payload.itemDetails || []).map((i) => i.coverImage).filter(Boolean) as string[]].slice(0, 4),
      provider: `OpenRouter (${model})`,
      providerModel: model,
      rawResponse: {
        engine: 'openrouter_image',
        synthesizedFromItems: (payload.itemDetails || []).map((i) => i.name),
        referenceImagesAttached,
      },
    };
  }

  async chat(message: string, history: Array<{ role: string; content: string }> = []): Promise<string | null> {
    const apiKey = (process.env.OPENROUTER_API_KEY || '').trim();
    if (!apiKey) return null;

    const model = (process.env.OPENROUTER_CHAT_MODEL || 'stealth/tinsel-alpha').trim();
    const systemPrompt =
      'You are the Luxury AI Event Concierge for WED IT / Four Seasons Events Atelier in Dubai. Be concise, warm, and helpful about luxury wedding mandaps, stages, floral decor, packages (Essential AED 49k, Signature AED 99k, Royal Luxe AED 185k), and digital invitations.';

    const msgs = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6).map((h) => ({ role: h.role === 'assistant' ? 'assistant' : 'user', content: String(h.content || '') })),
      { role: 'user', content: message },
    ];

    try {
      const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ model, messages: msgs }),
        signal: AbortSignal.timeout(15000),
      });
      if (!resp.ok) return null;
      const data: any = await resp.json();
      const text = data?.choices?.[0]?.message?.content;
      return typeof text === 'string' && text.trim() ? text.trim() : null;
    } catch {
      return null;
    }
  }
}
