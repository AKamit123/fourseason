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

    // 1. Collect up to 6 selected reference photos with explicit spatial venue placement zones
    const getPlacementZone = (item: { name: string; category?: string }) => {
      const cat = String(item.category || '').toLowerCase();
      const nm = String(item.name || '').toLowerCase();
      if (cat.includes('entrance') || cat.includes('welcome') || nm.includes('arch') || nm.includes('entrance') || nm.includes('welcome') || nm.includes('walkway')) {
        return 'FRONT FOREGROUND ENTRANCE & CENTRAL AISLE leading into the venue';
      }
      if (cat.includes('stage') || nm.includes('stage') || nm.includes('backdrop') || nm.includes('led')) {
        return 'FAR BACK CENTER MAIN STAGE elevated with architectural lighting';
      }
      if (cat.includes('mandap') || cat.includes('swing') || cat.includes('jhoola') || nm.includes('mandap') || nm.includes('jhoola') || nm.includes('swing')) {
        return 'CENTER FOCAL PLATFORM along the main central aisle';
      }
      if (cat.includes('bar') || cat.includes('photobooth') || nm.includes('bar') || nm.includes('photobooth') || nm.includes('booth')) {
        return 'LEFT OR RIGHT SIDE PERIMETER ZONE facing inward toward the central aisle';
      }
      if (cat.includes('lounge') || cat.includes('furniture') || cat.includes('seating') || cat.includes('table') || nm.includes('sofa') || nm.includes('chair') || nm.includes('table')) {
        return 'SYMMETRICAL MID-GROUND SEATING & LOUNGE ZONES flanking the central aisle';
      }
      if (cat.includes('floral') || nm.includes('centerpiece') || nm.includes('floral')) {
        return 'CENTERPIECE TABLES, AISLE BORDERS & FOCAL ACCENTS throughout the venue';
      }
      return 'PROPER ARCHITECTURAL EVENT ZONE integrated cleanly into the venue layout';
    };

    const contentParts: any[] = [];
    const mappedDescriptions: string[] = [];
    const refItems = (payload.itemDetails || []).slice(0, 6);
    for (const item of refItems) {
      const localPath = this.resolveLocalAssetPath(item.coverImage);
      if (!localPath) {
        mappedDescriptions.push(`- ${item.name}: place at ${getPlacementZone(item)}`);
        continue;
      }
      try {
        const buf = fs.readFileSync(localPath);
        const ext = path.extname(localPath).toLowerCase();
        const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
        contentParts.push({
          type: 'image_url',
          image_url: { url: `data:${mime};base64,${buf.toString('base64')}` },
        });
        mappedDescriptions.push(`- [Reference Image ${contentParts.length}] ${item.name}: place at ${getPlacementZone(item)}`);
      } catch (e: any) {
        this.logger.warn(`Could not read reference image ${localPath}: ${e.message}`);
        mappedDescriptions.push(`- ${item.name}: place at ${getPlacementZone(item)}`);
      }
    }
    referenceImagesAttached = contentParts.length;

    if (referenceImagesAttached > 0) {
      const mergePrompt = [
        'ARCHITECTURAL FULL-VENUE LAYOUT & STRICT INVENTORY PRESERVATION:',
        'Generate a 16:9 WIDE HORIZONTAL LANDSCAPE (width wider than height) elevated 3/4 bird’s-eye overview photograph of the ENTIRE luxury event venue — showing the full layout from the front entrance arch all the way to the back main stage AND both left and right side perimeter zones (NOT a portrait crop or close-up).',
        'Place EVERY selected inventory item from the attached reference photos into its PROPER architectural zone and make sure ALL of them are clearly visible:',
        ...mappedDescriptions,
        `Visual Theme: ${payload.visualTheme || 'Luxury Event'}.`,
        payload.instructions ? `Special Styling Instructions: ${payload.instructions}` : '',
        'Keep the EXACT physical structure, design, floral style, and color palette of each attached reference item. Ensure balanced symmetrical spacing, clear central walkway, visible side booths/bars/photobooths, warm architectural lighting, and 8k editorial photography quality.',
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
          image_config: { aspect_ratio: payload.aspectRatio || '16:9' },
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
