import { NextRequest, NextResponse } from 'next/server';
import {
  DEMO_CATEGORIES,
  DEMO_ITEMS,
  DEMO_TEMPLATES,
  DEMO_KPIS,
  DEMO_INQUIRIES,
  DEMO_BOOKINGS,
  DEMO_SERVICES,
  DEMO_PORTFOLIO,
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
const recentAiGenerations = new Map<string, any>();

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
        const q = searchParam.toLowerCase();
        filtered = filtered.filter(
          (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
        );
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

    // 8. Services
    if (pathname === 'services' || pathname === 'services/all') {
      return NextResponse.json(DEMO_SERVICES);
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

      if (pathname !== 'ai/generate-video') {
        try {
          const hfToken = (process.env.HF_API_TOKEN || '').trim();
          if (hfToken) {
            const hfResp = await fetch('https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${hfToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ inputs: prompt }),
              signal: AbortSignal.timeout(25000),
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

          if (resultUrl === matchedItem.coverImage) {
            const seed = Math.floor(Math.random() * 999999);
            const pollUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=824&nologo=true&seed=${seed}`;
            const pollResp = await fetch(pollUrl, {
              method: 'GET',
              redirect: 'follow',
              signal: AbortSignal.timeout(25000),
            });
            const ct = pollResp.headers.get('content-type') || '';
            if (pollResp.ok && ct.startsWith('image/')) {
              const buf = Buffer.from(await pollResp.arrayBuffer());
              if (buf.length > 5000) {
                resultUrl = `data:${ct.split(';')[0]};base64,${buf.toString('base64')}`;
                provider = 'Pollinations AI (Free Flux Engine)';
              }
            }
          }
        } catch (_) {
          // Graceful fallback to matchedItem.coverImage
        }
      }

      const resultPayload = {
        id: 'gen-' + Date.now(),
        status: 'COMPLETED',
        resultUrl,
        provider,
        prompt: body.prompt || prompt,
        visualTheme: body.visualTheme || 'Red Bloom',
      };
      recentAiGenerations.set(resultPayload.id, resultPayload);
      return NextResponse.json(resultPayload);
    }

    // 3. AI Concierge Chat
    if (pathname === 'ai/chat') {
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
  let body: any = {};
  try {
    body = await req.json();
  } catch (_) {}
  return NextResponse.json({ success: true, ...body });
}

export async function DELETE() {
  return NextResponse.json({ success: true });
}
