import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class GeminiImageProvider {
  private readonly logger = new Logger(GeminiImageProvider.name);

  isConfigured(): boolean {
    const key = (process.env.GEMINI_API_KEY || '').trim();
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
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const model = (process.env.GEMINI_IMAGE_MODEL || 'gemini-2.0-flash-exp-image-generation').trim();
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const itemsDesc = (payload.itemDetails || [])
      .map((i) => `- ${i.name}${i.category ? ` (${i.category})` : ''}`)
      .join('\n');

    const fullPrompt = [
      'Create a single photorealistic luxury Dubai wedding ballroom concept photograph combining ALL of the following selected decor inventory items into one cohesive venue scene:',
      itemsDesc || payload.prompt,
      `Visual Theme: ${payload.visualTheme || 'Royal Luxury'}.`,
      payload.instructions ? `Special Styling Instructions: ${payload.instructions}` : '',
      'Preserve realistic proportions, warm architectural lighting, crystal chandeliers, and editorial luxury photography quality. Output an image.',
    ]
      .filter(Boolean)
      .join('\n');

    const parts: any[] = [{ text: fullPrompt }];

    // Attach up to 4 selected inventory reference images so Gemini sees the actual items
    const refItems = (payload.itemDetails || []).slice(0, 4);
    for (const item of refItems) {
      const localPath = this.resolveLocalAssetPath(item.coverImage);
      if (!localPath) continue;
      try {
        const buf = fs.readFileSync(localPath);
        const ext = path.extname(localPath).toLowerCase();
        const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
        parts.push({
          inlineData: {
            mimeType,
            data: buf.toString('base64'),
          },
        });
      } catch (e: any) {
        this.logger.warn(`Could not read reference image ${localPath}: ${e.message}`);
      }
    }

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`Gemini API ${resp.status}: ${errText.slice(0, 200)}`);
    }

    const json: any = await resp.json();
    const candidates = json?.candidates || [];
    let imageData: { mimeType: string; data: string } | null = null;
    for (const cand of candidates) {
      const cParts = cand?.content?.parts || [];
      for (const p of cParts) {
        if (p?.inlineData?.data) {
          imageData = p.inlineData;
          break;
        }
      }
      if (imageData) break;
    }

    if (!imageData) {
      throw new Error('Gemini response did not include generated image data');
    }

    const ext = imageData.mimeType?.includes('png') ? '.png' : '.jpg';
    const outDir = path.join(__dirname, '..', '..', '..', 'uploads', 'ai');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const filename = `${randomUUID()}${ext}`;
    fs.writeFileSync(path.join(outDir, filename), Buffer.from(imageData.data, 'base64'));

    const resultUrl = `/uploads/ai/${filename}`;
    return {
      resultUrl,
      thumbnailUrls: [resultUrl, ...(payload.itemDetails || []).map((i) => i.coverImage).filter(Boolean) as string[]].slice(0, 4),
      provider: `Google Gemini (${model})`,
      providerModel: model,
      rawResponse: {
        synthesizedFromItems: (payload.itemDetails || []).map((i) => i.name),
        referenceImagesAttached: parts.length - 1,
      },
    };
  }
}
