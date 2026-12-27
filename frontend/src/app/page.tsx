'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Check } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AiPlannerWizard } from '@/components/AiPlannerWizard';
import { RequirementFormModal } from '@/components/RequirementFormModal';
import { WhatsAppChatbotWidget } from '@/components/WhatsAppChatbotWidget';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { api } from '@/lib/api';
import { DEMO_PACKAGES } from '@/lib/demoData';

export default function HomePage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [plannerOpen, setPlannerOpen] = useState(false);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqInitialData, setRfqInitialData] = useState<any | null>(null);
  const [packages, setPackages] = useState<any[]>(DEMO_PACKAGES);
  const [addedPkgId, setAddedPkgId] = useState<string | null>(null);

  useEffect(() => {
    api
      .getPackages()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) setPackages(res);
      })
      .catch(() => {});
  }, []);

  const handleQuickAddToCart = async (pkg: any) => {
    if (typeof window === 'undefined') return;
    const basePrice = Number(pkg.priceAed ?? pkg.price ?? 0);
    const entry = {
      id: 'cart-' + Date.now(),
      packageId: pkg.id,
      packageName: pkg.name,
      packageImage: pkg.coverImage || '/ai_home/card_weddings.jpg',
      basePriceAed: basePrice,
      selectedAddOns: [],
      totalPriceAed: basePrice,
    };

    try {
      const raw = sessionStorage.getItem('fs_package_cart') || localStorage.getItem('fs_package_cart');
      const existing = raw ? JSON.parse(raw) : [];
      const next = Array.isArray(existing) ? [...existing, entry] : [entry];
      const json = JSON.stringify(next);
      sessionStorage.setItem('fs_package_cart', json);
      localStorage.setItem('fs_package_cart', json);
      window.dispatchEvent(new Event('fs-cart-updated'));

      const token = localStorage.getItem('fs_auth_token');
      if (token) {
        api.addToCart(entry).catch(() => {});
      }
    } catch {}

    setAddedPkgId(pkg.id);
    setTimeout(() => setAddedPkgId(null), 1600);
  };

  const platformModules = [
    {
      eyebrow: 'MODULE 01 · AI VISUALIZER',
      title: 'Inventory AI Studio',
      desc: 'Select real mandaps, stages, bars & photobooths and merge them into a 16:9 wide-angle venue render.',
      image: '/inventory_v2/hindu-wedding-mandap.jpg',
      href: '/studio',
    },
    {
      eyebrow: 'MODULE 02 · COMMERCE',
      title: 'Packages, Add-ons & Cart',
      desc: 'Pre-defined Wedding & Gala packages with DJ, Photo/Video, Special Effects, Promo Codes & Cart.',
      image: '/ai_home/card_weddings.jpg',
      href: '/packages',
    },
    {
      eyebrow: 'MODULE 03 · GUEST SUITE',
      title: 'Digital Invitations & RSVP',
      desc: 'Bespoke acrylic floral arch & royal invite templates with live guest RSVP & meal tracking.',
      image: '/inventory_v2/haldi-centerpiece.jpg',
      href: '/invitations',
    },
    {
      eyebrow: 'MODULE 04 · SALES DECK',
      title: '16:9 Proposal PDF Generator',
      desc: 'Instant multi-slide Ajman-grade presentation PDF with AI visuals, per-item specs, schedule & pricing.',
      image: '/inventory_v2/reception-couple-stage.jpg',
      href: '/studio',
    },
    {
      eyebrow: 'MODULE 05 · CONCIERGE',
      title: 'Plan With Event & Portal',
      desc: 'Guided event wizard, WhatsApp concierge, client portal for saved plans, and Admin CMS.',
      image: '/inventory_v2/mehendi-bar.jpg',
      href: '/portal',
    },
  ];

  const handleOpenRfq = (data?: any) => {
    if (typeof data === 'string') {
      setRfqInitialData({ occasion: data });
    } else if (data) {
      setRfqInitialData(data);
    } else {
      setRfqInitialData(null);
    }
    setRfqOpen(true);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFFDF9] text-[#1E1A16]">
      <Navbar
        onOpenPlanner={() => setPlannerOpen(true)}
        onOpenRfq={() => handleOpenRfq()}
      />

      {/* 1. Beach Background Banner Hero (Theme 1 Ivory Champagne) */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Trusted Venues Strip */}
      <section className="py-5 sm:py-6 bg-white border-y border-[#EFE5D5]">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 text-[11px] sm:text-xs font-serif text-[#8C8375] text-center">
          <span className="w-full sm:w-auto font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#B38E36]">
            Trusted At
          </span>
          <span>Atlantis The Royal</span>
          <span>Armani Hotel</span>
          <span>Bulgari Resort</span>
          <span>Palazzo Versace</span>
          <span>Madinat Jumeirah</span>
        </div>
      </section>

      {/* 3. Our Platform Modules (6-Card Grid Matching Theme 1) */}
      <section id="modules" className="py-14 sm:py-20 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
                {isAr ? 'وحدات المنصة' : 'OUR PLATFORM MODULES'}
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E1A16] mt-1">
                {isAr ? 'كل ما تحتاجه من الرؤية إلى التنفيذ' : 'Everything From Vision to Execution'}
              </h2>
            </div>
            <span className="text-xs text-[#786F62]">5 Integrated Event Atelier Modules</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {platformModules.map((mod) => (
              <Link
                key={mod.title}
                href={mod.href}
                className="group rounded-3xl bg-white border border-[#EDE3D2] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-48 sm:h-52 overflow-hidden bg-[#F5EFE4]">
                  <img
                    src={mod.image}
                    alt={mod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B38E36] block">
                    {mod.eyebrow}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#1E1A16] group-hover:text-[#B38E36] transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-[#5C5346] leading-relaxed">{mod.desc}</p>
                </div>
              </Link>
            ))}

            {/* 6th Highlight Card: 4,800+ Luxury Galas Delivered */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FAF1DF] to-[#F4E3C3] border border-[#E5CE9F] p-7 flex flex-col justify-between shadow-sm">
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8F6E22] block">
                  NEED CUSTOM PRODUCTION?
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] leading-snug">
                  4,800+ Luxury Galas Delivered
                </h3>
                <p className="text-xs text-[#5C5346] leading-relaxed">
                  In-house warehouse inventory across Dubai &amp; UAE with conflict-free date locking.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlannerOpen(true)}
                className="gold-gradient-btn mt-6 px-5 py-3 rounded-full text-white text-xs font-bold text-center shadow-md hover:scale-[1.01] transition-transform"
              >
                Start Your Event Plan →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trending Packages: Signature Event Collections */}
      <section id="packages" className="py-14 sm:py-20 bg-[#FAF5EC] border-t border-[#EFE5D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
                TRENDING PACKAGES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-1">
                Signature Event Collections
              </h2>
            </div>
            <Link
              href="/packages"
              className="text-xs font-bold text-[#8F6E22] hover:text-[#1E1A16] transition-colors self-start sm:self-auto"
            >
              View All Packages →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {packages.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-white border border-[#EDE3D2] overflow-hidden p-5 space-y-4 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-48 rounded-2xl overflow-hidden bg-[#F3ECE0]">
                    <img
                      src={pkg.coverImage || '/ai_home/card_weddings.jpg'}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif font-bold text-lg text-[#1E1A16]">{pkg.name}</h3>
                      <span className="text-sm font-bold text-[#B38E36] shrink-0">
                        AED {Number(pkg.priceAed ?? pkg.price ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5346] line-clamp-2 leading-relaxed">{pkg.blurb}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleQuickAddToCart(pkg)}
                    className="gold-gradient-btn flex-1 py-2.5 rounded-full text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    {addedPkgId === pkg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                  <Link
                    href="/packages"
                    className="px-4 py-2.5 rounded-full border border-[#E5D7BE] hover:border-[#B38E36] text-xs font-semibold text-[#5C5346]"
                  >
                    Customize
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Minimal Centered CTA */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#EFE5D5] text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16]">
            Ready to design your celebration?
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5346]">
            Launch the AI Inventory Studio or request a tailored 16:9 proposal deck.
          </p>
          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setPlannerOpen(true)}
              className="gold-gradient-btn px-7 py-3 rounded-full text-white text-xs font-bold shadow-md"
            >
              Plan With Event
            </button>
            <button
              onClick={() => handleOpenRfq()}
              className="px-7 py-3 rounded-full border border-[#DFCCA8] bg-[#FFFDF9] hover:border-[#B38E36] text-[#1E1A16] text-xs font-semibold transition-colors"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <AiPlannerWizard
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
      />

      <RequirementFormModal
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        initialData={rfqInitialData}
      />

      <WhatsAppChatbotWidget />
    </main>
  );
}
