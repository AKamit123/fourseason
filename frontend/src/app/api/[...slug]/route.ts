import { NextRequest, NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';
import {
  DEMO_CATEGORIES,
  DEMO_ITEMS,
  DEMO_TEMPLATES,
  DEMO_KPIS,
  DEMO_INQUIRIES,
  DEMO_BOOKINGS,
  DEMO_SERVICES,
  DEMO_PORTFOLIO,
  DEMO_PACKAGES,
} from '@/lib/demoData';

const DEMO_SETTINGS = {
  meta_title: 'WED IT | Luxury Wedding & Event Atelier',
  meta_description:
    'Premier luxury wedding & event organizers. AI-powered event concepting, authentic rental mandaps, wave screen stages, Versace bars, and turnkey celebrations.',
  meta_keywords: 'luxury wedding planner, royal mandap, wave stage, event organizers, wed it',
  og_title: 'WED IT — Bespoke Luxury Celebrations & Weddings',
  og_description: 'Design your dream celebration with AI precision and authentic luxury atelier inventory.',
  og_image: '/reference_assets/luxury_mandap_twilight.jpg',
  twitter_card: 'summary_large_image',
  canonical_url: 'https://fourseasons.events',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  author: 'WED IT Events Atelier',
  google_verification: 'google-site-verification-token-fourseasons',
  locale: 'en_AE',
  geo_region: 'AE',
  geo_placename: 'Luxury Events Atelier',
  brand_name: 'WED IT',
  brand_tagline: 'Luxury Weddings & Events Atelier',
};

// In-memory store for recent AI generations so /ai/status/:id also returns the generated image
export const maxDuration = 60;
const recentAiGenerations = new Map<string, any>();
const customPackagesStore: any[] = [...DEMO_PACKAGES];
const demoCartStore: any[] = [];
const demoPromosStore: any[] = [
  {
    id: 'promo-1',
    code: 'ROYAL10',
    discountType: 'PERCENT',
    discountValue: 10,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
  {
    id: 'promo-2',
    code: 'WEDIT5000',
    discountType: 'FLAT',
    discountValue: 5000,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
];

export async function GET(req: NextRequest) {
  try {
    const pathname = req.nextUrl.pathname.replace(/^\/api\/?/, '');
    const searchParams = req.nextUrl.searchParams;

    // 1. Auth Profile & Customer Portal
    if (pathname === 'auth/profile') {
      return NextResponse.json({
        id: 'admin-001',
        name: 'WED IT Administrator',
        email: 'admin@fourseasons.ae',
        role: 'Administrator',
      });
    }
    if (pathname === 'auth/my-plans') {
      return NextResponse.json({
        inquiries: DEMO_INQUIRIES.slice(0, 2),
        bookings: DEMO_BOOKINGS.slice(0, 1),
      });
    }

    // 2. Inventory Categories
    if (pathname === 'inventory/categories' || pathname === 'inventory/categories/all') {
      return NextResponse.json(DEMO_CATEGORIES);
    }

    // 3. Inventory Items
    if (pathname === 'inventory/items') {
      const categoryParam = searchParams.get('category');
      const themeParam = searchParams.get('theme');
      const searchParam = searchParams.get('search');

      let filtered = [...DEMO_ITEMS];

      if (categoryParam && categoryParam !== 'All') {
        filtered = filtered.filter(
          (i) =>
            i.category.name.toLowerCase() === categoryParam.toLowerCase() ||
            i.category.slug.toLowerCase() === categoryParam.toLowerCase()
        );
      }
      if (themeParam && themeParam !== 'All') {
        filtered = filtered.filter((i) => i.theme.toLowerCase() === themeParam.toLowerCase());
      }
      if (searchParam) {
        const typoMap: Record<string, string> = {
          mantap: 'mandap',
          mandapam: 'mandap',
          mehndi: 'mehendi',
          sangeeth: 'sangeet',
          jhula: 'jhoola',
          flwrs: 'floral',
        };
        const synonymMap: Record<string, string[]> = {
          centerpiece: ['centerpiece', 'centrepiece'],
          centrepiece: ['centerpiece', 'centrepiece'],
          centerpieces: ['centerpieces', 'centrepieces'],
          centrepieces: ['centerpieces', 'centrepieces'],
        };
        const tokens = searchParam
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((t) => typoMap[t] || t);

        const editDist1 = (a: string, b: string) => {
          if (Math.abs(a.length - b.length) > 1) return false;
          let diffs = 0;
          let i = 0;
          let j = 0;
          while (i < a.length && j < b.length) {
            if (a[i] === b[j]) {
              i++;
              j++;
            } else {
              diffs++;
              if (diffs > 1) return false;
              if (a.length > b.length) i++;
              else if (b.length > a.length) j++;
              else {
                i++;
                j++;
              }
            }
          }
          return diffs + (a.length - i) + (b.length - j) <= 1;
        };

        filtered = filtered.filter((i) => {
          const hay = `${i.name} ${i.description} ${i.theme} ${i.category?.name || ''}`.toLowerCase();
          const hayWords = hay.split(/[^a-z0-9]+/).filter(Boolean);
          return tokens.every((tok) => {
            const variants = synonymMap[tok] || [tok];
            return variants.some(
              (v) => hay.includes(v) || (v.length >= 4 && hayWords.some((hw) => editDist1(v, hw)))
            );
          });
        });
      }

      return NextResponse.json({
        items: filtered,
        total: filtered.length,
        page: 1,
        limit: 100,
      });
    }

    // 4. Analytics KPI, Activity Logs & Backup Export
    if (pathname === 'analytics/dashboard') {
      return NextResponse.json(DEMO_KPIS);
    }
    if (pathname === 'analytics/logs') {
      return NextResponse.json([
        {
          id: 'log-1',
          action: 'SYSTEM_AUDIT_READY',
          entityType: 'Platform',
          entityId: 'wedit-prod',
          actorEmail: 'admin@fourseasons.ae',
          createdAt: new Date().toISOString(),
          details: { status: 'Verified staging baseline' },
        },
      ]);
    }
    if (pathname === 'analytics/export-backup') {
      return NextResponse.json({
        exportedAt: new Date().toISOString(),
        source: 'vercel-demo-snapshot',
        categories: DEMO_CATEGORIES,
        items: DEMO_ITEMS,
        inquiries: DEMO_INQUIRIES,
        bookings: DEMO_BOOKINGS,
      });
    }

    // 5. Inquiries
    if (pathname === 'inquiries') {
      return NextResponse.json({ inquiries: DEMO_INQUIRIES, total: DEMO_INQUIRIES.length });
    }

    // 6. Bookings
    if (pathname === 'bookings') {
      return NextResponse.json(DEMO_BOOKINGS);
    }

    // 7. Invitations Templates & Public View
    if (pathname === 'invitations/templates') {
      return NextResponse.json(DEMO_TEMPLATES);
    }
    if (pathname.startsWith('invitations/view/')) {
      const slug = pathname.split('/').pop() || 'royal-celebration';
      return NextResponse.json({
        id: 'inv-demo-1',
        shareSlug: slug,
        title: 'Priya & Rohan — The Grand Wedding & Reception',
        coupleNames: 'Priya & Rohan',
        eventName: 'The Grand Wedding & Reception',
        eventDate: '2026-11-20',
        eventTime: '6:30 PM Onwards',
        venueName: 'The Grand St. Regis Ballroom',
        venueAddress: 'The Palm, Dubai',
        customMessage: 'Together with their families, we invite you to celebrate our union.',
        contactDetails: '+971 4 398 2211 | concierge@fourseasons.com',
        fontFamily: 'Playfair Display',
        primaryColor: '#FAF6F0',
        secondaryColor: '#C8A24B',
        template: DEMO_TEMPLATES[0],
      });
    }

    // 8. Services & Packages & Cart
    if (pathname === 'services' || pathname === 'services/all') {
      return NextResponse.json(DEMO_SERVICES);
    }
    if (pathname === 'packages') {
      return NextResponse.json(customPackagesStore.filter((p) => p.isActive !== false));
    }
    if (pathname === 'packages/all') {
      return NextResponse.json(customPackagesStore);
    }
    if (pathname === 'cart') {
      const sid = searchParams.get('sessionId');
      return NextResponse.json(sid ? demoCartStore.filter((c) => c.sessionId === sid) : demoCartStore);
    }
    if (pathname === 'promos') {
      return NextResponse.json(demoPromosStore);
    }

    // 9. Portfolio
    if (pathname === 'portfolio' || pathname === 'portfolio/all') {
      return NextResponse.json(DEMO_PORTFOLIO);
    }

    // 10. Settings & SEO
    if (pathname === 'settings/seo' || pathname === 'settings/all' || pathname === 'settings/public') {
      return NextResponse.json(DEMO_SETTINGS);
    }

    // 11. AI History & Status
    if (pathname === 'ai/history') {
      return NextResponse.json([]);
    }
    if (pathname.startsWith('ai/status/')) {
      const id = pathname.split('/').pop() || '';
      const cached = recentAiGenerations.get(id);
      if (cached) {
        return NextResponse.json(cached);
      }
      return NextResponse.json({
        id,
        status: 'COMPLETED',
        resultUrl: DEMO_ITEMS[3]?.coverImage || '/reference_assets/hero_mandap_red.jpg',
        provider: 'WED IT Visual Compositor',
        prompt: 'Luxury WED IT Event Atelier Concept',
      });
    }

    // 12. Zoho & WhatsApp
    if (pathname === 'zoho/config') {
      return NextResponse.json({ isEnabled: true, autoSyncLeads: true });
    }
    if (pathname === 'zoho/sync-logs') {
      return NextResponse.json([]);
    }
    if (pathname === 'whatsapp/config') {
      return NextResponse.json({ isEnabled: true, autoReplyWelcome: true });
    }
    if (pathname === 'whatsapp/logs') {
      return NextResponse.json([]);
    }

    return NextResponse.json({ status: 'ok', pathname });
  } catch (err: any) {
    return NextResponse.json({ status: 'fallback', message: err?.message || 'ok' });
  }
}

export async function POST(req: NextRequest) {
  try {
    const pathname = req.nextUrl.pathname.replace(/^\/api\/?/, '');

    // Secure Image Upload (multipart/form-data)
    if (pathname === 'uploads/image') {
      try {
        const fd = await req.formData();
        const file = fd.get('file') as File | null;
        if (!file) {
          return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
        }
        const buf = Buffer.from(await file.arrayBuffer());
        const mime = file.type || 'image/jpeg';
        const dataUrl =
          buf.byteLength <= 750 * 1024
            ? `data:${mime};base64,${buf.toString('base64')}`
            : '/reference_assets/hero_mandap_red.jpg';
        return NextResponse.json({
          success: true,
          filename: file.name,
          url: dataUrl,
          size: file.size,
          mimetype: mime,
        });
      } catch {
        return NextResponse.json({
          success: true,
          filename: 'uploaded.jpg',
          url: '/reference_assets/hero_mandap_red.jpg',
        });
      }
    }

    let body: any = {};
    try {
      body = await req.json();
    } catch (_) {}

    // 1. Auth Login / Register / Password Reset
    if (pathname === 'auth/login' || pathname === 'auth/register') {
      const email = body?.email || 'admin@fourseasons.ae';
      const isCust = pathname === 'auth/register' || !email.toLowerCase().includes('admin');
      return NextResponse.json({
        accessToken: 'fs_live_secure_admin_token_2026',
        user: {
          id: isCust ? 'cust-' + Date.now() : 'admin-001',
          name: body?.name || (isCust ? 'Valued Client' : 'WED IT Administrator'),
          email,
          role: isCust ? 'customer' : 'Administrator',
        },
      });
    }
    if (pathname === 'auth/forgot-password') {
      return NextResponse.json({
        success: true,
        message: 'If your email is registered, reset instructions have been prepared.',
      });
    }
    if (pathname === 'auth/reset-password') {
      return NextResponse.json({ success: true, message: 'Password updated successfully.' });
    }

    // 2. AI Image / Video Generation
    if (pathname === 'ai/generate-image' || pathname === 'ai/generate' || pathname === 'ai/generate-video') {
      const selectedItems = DEMO_ITEMS.filter((it) => body.itemIds?.includes(it.id));
      const matchedItem = selectedItems[0] || DEMO_ITEMS[3];
      const itemNames = selectedItems.map((it) => it.name).join(', ');
      const prompt = [
        'Photorealistic luxury Dubai wedding ballroom concept photograph,',
        itemNames ? `featuring ${itemNames},` : body.prompt || 'Luxury WED IT Event Atelier Concept,',
        `visual theme: ${body.visualTheme || 'Red Bloom'},`,
        body.instructions ? `${body.instructions},` : '',
        'sharp focus, high detail, warm architectural lighting, crystal chandeliers, rich floral arrangements, editorial 8k DSLR photography',
      ]
        .filter(Boolean)
        .join(' ')
        .slice(0, 600);

      let resultUrl = matchedItem.coverImage;
      let provider = 'Fallback Catalog';
      const fallbackUrl = matchedItem.coverImage;

      if (pathname !== 'ai/generate-video') {
        try {
          const openRouterKey = (process.env.OPENROUTER_API_KEY || '').trim();
          if (openRouterKey) {
            // 1. Attach up to 6 selected inventory reference photos with explicit spatial placement zones
            const detailList = Array.isArray(body.itemDetails) && body.itemDetails.length > 0 ? body.itemDetails : selectedItems;
            const refSources = detailList.slice(0, 6);

            const getPlacementZone = (item: any) => {
              const cat = String(item?.category?.name || item?.category || '').toLowerCase();
              const nm = String(item?.name || '').toLowerCase();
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

            const refParts: any[] = [];
            const mappedDescriptions: string[] = [];
            for (const item of refSources) {
              if (!item?.coverImage || String(item.coverImage).startsWith('http')) {
                mappedDescriptions.push(`- ${item?.name || 'Decor Item'}: place at ${getPlacementZone(item)}`);
                continue;
              }
              const rel = String(item.coverImage).replace(/^\/+/, '').replace(/\//g, path.sep);
              const filePath = path.join(process.cwd(), 'public', rel);
              if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                try {
                  const buf = fs.readFileSync(filePath);
                  const ext = path.extname(filePath).toLowerCase();
                  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
                  refParts.push({ type: 'image_url', image_url: { url: `data:${mime};base64,${buf.toString('base64')}` } });
                  mappedDescriptions.push(`- [Reference Image ${refParts.length}] ${item.name}: place at ${getPlacementZone(item)}`);
                } catch {}
              } else {
                mappedDescriptions.push(`- ${item?.name || 'Decor Item'}: place at ${getPlacementZone(item)}`);
              }
            }

            if (refParts.length > 0) {
              const mergeModel = 'google/gemini-2.5-flash-image';
              const mergePrompt = [
                'ARCHITECTURAL FULL-VENUE LAYOUT & STRICT INVENTORY PRESERVATION:',
                'Generate a 16:9 WIDE HORIZONTAL LANDSCAPE (width wider than height) elevated 3/4 bird’s-eye overview photograph of the ENTIRE luxury event venue — showing the full layout from the front entrance arch all the way to the back main stage AND both left and right side perimeter zones (NOT a portrait crop or close-up).',
                'Place EVERY selected inventory item from the attached reference photos into its PROPER architectural zone and make sure ALL of them are clearly visible:',
                ...mappedDescriptions,
                `Visual Theme: ${body.visualTheme || refSources[0]?.theme || 'Luxury Event'}.`,
                body.instructions ? `Additional Notes: ${body.instructions}.` : '',
                'Keep the EXACT physical structure, design, floral style, and color palette of each attached reference item. Ensure balanced symmetrical spacing, clear central walkway, visible side booths/bars/photobooths, warm architectural lighting, and 8k editorial photography quality.',
              ]
                .filter(Boolean)
                .join('\n');

              const mergeResp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${openRouterKey}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  model: mergeModel,
                  messages: [{ role: 'user', content: [{ type: 'text', text: mergePrompt }, ...refParts] }],
                  modalities: ['image', 'text'],
                  image_config: { aspect_ratio: body.aspectRatio || '16:9' },
                }),
                signal: AbortSignal.timeout(45000),
              });
              if (mergeResp.ok) {
                const mergeJson: any = await mergeResp.json();
                const msg = mergeJson?.choices?.[0]?.message;
                const imgUrl =
                  msg?.images?.[0]?.image_url?.url ||
                  (Array.isArray(msg?.content)
                    ? msg.content.find((p: any) => p?.type === 'image_url' && p?.image_url?.url)?.image_url?.url
                    : undefined);
                if (typeof imgUrl === 'string' && imgUrl.length > 20) {
                  resultUrl = imgUrl;
                  provider = `OpenRouter (${mergeModel} · Exact Item Merge)`;
                }
              }
            }

            // 2. Fallback to /v1/images (black-forest-labs/flux.2-klein-4b) only if no reference images or merge failed
            if (resultUrl === matchedItem.coverImage) {
              const orModel = (process.env.OPENROUTER_IMAGE_MODEL || 'black-forest-labs/flux.2-klein-4b').trim();
              const orResp = await fetch('https://openrouter.ai/api/v1/images', {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${openRouterKey}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  model: orModel,
                  prompt,
                  response_format: 'url',
                }),
                signal: AbortSignal.timeout(45000),
              });
              if (orResp.ok) {
                const orJson: any = await orResp.json();
                const imgUrl =
                  orJson?.data?.[0]?.url ||
                  (orJson?.data?.[0]?.b64_json ? `data:image/png;base64,${orJson.data[0].b64_json}` : undefined);
                if (typeof imgUrl === 'string' && imgUrl.length > 20) {
                  resultUrl = imgUrl;
                  provider = `OpenRouter (${orModel})`;
                }
              }
            }
          }

          const hfToken = (process.env.HF_API_TOKEN || '').trim();
          if (resultUrl === matchedItem.coverImage && hfToken) {
            const hfResp = await fetch('https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${hfToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ inputs: prompt }),
              signal: AbortSignal.timeout(7500),
            });
            const ct = hfResp.headers.get('content-type') || '';
            if (hfResp.ok && ct.startsWith('image/')) {
              const buf = Buffer.from(await hfResp.arrayBuffer());
              if (buf.length > 5000) {
                resultUrl = `data:${ct.split(';')[0]};base64,${buf.toString('base64')}`;
                provider = 'Hugging Face (FLUX.1-schnell)';
              }
            }
          }
        } catch (_) {
          resultUrl = fallbackUrl;
        }
      }

      const resultPayload = {
        id: 'gen-' + Date.now(),
        status: 'COMPLETED',
        resultUrl,
        fallbackUrl,
        provider,
        prompt: body.prompt || prompt,
        visualTheme: body.visualTheme || 'Red Bloom',
      };
      recentAiGenerations.set(resultPayload.id, resultPayload);
      return NextResponse.json(resultPayload);
    }

    // 3. AI Concierge Chat
    if (pathname === 'ai/chat') {
      const openRouterKey = (process.env.OPENROUTER_API_KEY || '').trim();
      if (openRouterKey && body?.message) {
        try {
          const chatModel = (process.env.OPENROUTER_CHAT_MODEL || 'stealth/tinsel-alpha').trim();
          const orChat = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${openRouterKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: chatModel,
              messages: [
                {
                  role: 'system',
                  content:
                    'You are the Luxury AI Event Concierge for WED IT / Four Seasons Events Atelier in Dubai. Keep replies concise, warm, and helpful about luxury wedding mandaps, stages, floral decor, and packages.',
                },
                { role: 'user', content: String(body.message) },
              ],
            }),
            signal: AbortSignal.timeout(7500),
          });
          if (orChat.ok) {
            const data: any = await orChat.json();
            const replyText = data?.choices?.[0]?.message?.content;
            if (typeof replyText === 'string' && replyText.trim()) {
              return NextResponse.json({ reply: replyText.trim() });
            }
          }
        } catch (_) {}
      }
      return NextResponse.json({
        reply:
          'Welcome to WED IT. I am your AI Event Concierge. Our atelier inventory features authentic rental wave stages, royal mandaps, and bespoke production across Dubai venues. How may I assist your celebration?',
      });
    }

    // 4. Inquiries Submit
    if (pathname === 'inquiries/submit' || pathname === 'inquiries') {
      return NextResponse.json({
        success: true,
        referenceNo: 'FS-REQ-' + Date.now().toString().slice(-6),
        message: 'Inquiry registered with WED IT Concierge.',
      });
    }

    // 5. Bookings Create
    if (pathname === 'bookings/create' || pathname === 'bookings') {
      return NextResponse.json({
        success: true,
        bookingNumber: 'FS-BKG-' + Date.now().toString().slice(-6),
        message: 'Booking created successfully.',
      });
    }

    // 6. Invitations Create & RSVP
    if (pathname === 'invitations/create') {
      const slug = `${(body?.coupleNames || 'celebration').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
      return NextResponse.json({ success: true, shareSlug: slug, ...body });
    }
    if (pathname.startsWith('invitations/rsvp/')) {
      return NextResponse.json({ success: true, message: 'RSVP recorded successfully.' });
    }

    // 7. Inventory Categories & Items Create
    if (pathname === 'inventory/categories') {
      return NextResponse.json({
        id: 'cat-' + Date.now(),
        name: body?.name || 'Custom Category',
        slug: (body?.name || 'custom').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
    }
    if (pathname === 'inventory/items') {
      return NextResponse.json({
        id: 'item-' + Date.now(),
        ...body,
        status: 'AVAILABLE',
      });
    }

    // 7b. Packages & Cart Create
    if (pathname === 'packages') {
      const created = {
        id: 'pkg-' + Date.now(),
        slug: `${(body?.name || 'package').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`,
        isActive: true,
        ...body,
        priceAed: Number(body?.priceAed) || 0,
      };
      customPackagesStore.unshift(created);
      return NextResponse.json(created);
    }
    if (pathname === 'cart') {
      const item = {
        id: 'cart-' + Date.now(),
        createdAt: new Date().toISOString(),
        ...body,
      };
      demoCartStore.unshift(item);
      return NextResponse.json(item);
    }
    if (pathname === 'promos') {
      const created = {
        id: 'promo-' + Date.now(),
        code: String(body?.code || '').trim().toUpperCase(),
        discountType: body?.discountType === 'FLAT' ? 'FLAT' : 'PERCENT',
        discountValue: Number(body?.discountValue) || 0,
        expiresAt: body?.expiresAt || null,
        isActive: true,
      };
      demoPromosStore.unshift(created);
      return NextResponse.json(created);
    }
    if (pathname === 'promos/validate') {
      const code = String(body?.code || '').trim().toUpperCase();
      const amount = Number(body?.amount) || 0;
      const found = demoPromosStore.find((p) => p.code === code && p.isActive !== false);
      if (!found) {
        return NextResponse.json({ valid: false, message: 'Invalid or inactive promo code' });
      }
      if (found.expiresAt && new Date(found.expiresAt).getTime() < Date.now()) {
        return NextResponse.json({ valid: false, message: 'This promo code has expired' });
      }
      const rawDiscount =
        found.discountType === 'FLAT'
          ? Number(found.discountValue)
          : Math.round((amount * Number(found.discountValue)) / 100);
      const discountAmount = Math.min(amount, Math.max(0, rawDiscount));
      return NextResponse.json({
        valid: true,
        code: found.code,
        discountType: found.discountType,
        discountValue: found.discountValue,
        discountAmount,
        finalTotal: Math.max(0, amount - discountAmount),
        expiresAt: found.expiresAt,
      });
    }

    // 8. Settings & SEO update
    if (pathname === 'settings/seo' || pathname === 'settings/update') {
      return NextResponse.json({
        success: true,
        message: 'Settings updated successfully.',
      });
    }

    return NextResponse.json({ success: true, pathname, ...body });
  } catch (err: any) {
    return NextResponse.json({ success: true, message: err?.message || 'ok' });
  }
}

export async function PUT(req: NextRequest) {
  let body: any = {};
  try {
    body = await req.json();
  } catch (_) {}
  return NextResponse.json({ success: true, ...body });
}

export async function PATCH(req: NextRequest) {
  const pathname = req.nextUrl.pathname.replace(/^\/api\/?/, '');
  let body: any = {};
  try {
    body = await req.json();
  } catch (_) {}
  if (pathname.startsWith('packages/')) {
    const id = pathname.split('/').pop();
    const idx = customPackagesStore.findIndex((p) => p.id === id);
    if (idx !== -1) {
      customPackagesStore[idx] = { ...customPackagesStore[idx], ...body, priceAed: Number(body?.priceAed ?? customPackagesStore[idx].priceAed) };
      return NextResponse.json(customPackagesStore[idx]);
    }
  }
  return NextResponse.json({ success: true, ...body });
}

export async function DELETE(req: NextRequest) {
  const pathname = req.nextUrl.pathname.replace(/^\/api\/?/, '');
  if (pathname.startsWith('packages/')) {
    const id = pathname.split('/').pop();
    const idx = customPackagesStore.findIndex((p) => p.id === id);
    if (idx !== -1) customPackagesStore.splice(idx, 1);
  }
  if (pathname.startsWith('promos/')) {
    const id = pathname.split('/').pop();
    const idx = demoPromosStore.findIndex((p) => p.id === id);
    if (idx !== -1) demoPromosStore.splice(idx, 1);
  }
  if (pathname.startsWith('cart/clear')) {
    demoCartStore.length = 0;
  } else if (pathname.startsWith('cart/')) {
    const id = pathname.split('/').pop();
    const idx = demoCartStore.findIndex((c) => c.id === id);
    if (idx !== -1) demoCartStore.splice(idx, 1);
  }
  return NextResponse.json({ success: true });
}
