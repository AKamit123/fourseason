'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Check,
  ShieldCheck,
  Zap,
  Clock,
  BadgePercent,
  MessageCircle,
} from 'lucide-react';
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

  const trustedVenues = [
    'Atlantis The Royal',
    'Armani Hotel',
    'Bulgari Resort',
    'Palazzo Versace',
    'Madinat Jumeirah',
    'One&Only Mirage',
    'Ritz-Carlton DIFC',
    'Al Habtoor Palace',
  ];

  const exploreServices = [
    { title: 'Mandaps', tag: 'Ceremony', image: '/inventory_v2/hindu-wedding-mandap.jpg', href: '/studio' },
    { title: 'Stages & LED', tag: 'Production', image: '/inventory_v2/reception-couple-stage.jpg', href: '/studio' },
    { title: 'Floral Decor', tag: 'Styling', image: '/inventory_v2/haldi-centerpiece.jpg', href: '/studio' },
    { title: 'Designer Bars', tag: 'Hospitality', image: '/inventory_v2/mehendi-bar.jpg', href: '/studio' },
    { title: 'Photobooths', tag: 'Experiences', image: '/inventory_v2/sufi-night-photobooth.jpg', href: '/studio' },
    { title: 'Entrance Arches', tag: 'Arrivals', image: '/inventory_v2/nikah-entrance-arch.jpg', href: '/studio' },
    { title: 'DJ & Special Effects', tag: 'Add-ons', image: '/inventory_v2/sufi-night-couple-stage.jpg', href: '/packages' },
    { title: 'Digital Invitations', tag: 'Live RSVP', image: '/reference_assets/luxury_royal_invite_box.jpg', href: '/invitations' },
  ];

  const whyChoose = [
    { icon: BadgePercent, title: 'BEST PRICE GUARANTEE' },
    { icon: Sparkles, title: 'IN-HOUSE INVENTORY' },
    { icon: ShieldCheck, title: 'CONFLICT-FREE DATES' },
    { icon: Clock, title: 'FAST CONCIERGE' },
    { icon: Zap, title: 'ON-TIME EXECUTION' },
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
    <main className="min-h-screen bg-[#FFFDF9] text-[#1E1A16]">
      <Navbar
        onOpenPlanner={() => setPlannerOpen(true)}
        onOpenRfq={() => handleOpenRfq()}
      />

      {/* 1. Light & Creative Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Trusted Venues Strip */}
      <section className="py-10 bg-white border-b border-[#F0E8DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9A8F7E] block mb-5">
            {isAr ? 'شركاء القاعات والفنادق الفاخرة' : 'TRUSTED AT DUBAI’S PREMIER VENUES'}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 items-center">
            {trustedVenues.map((v) => (
              <div
                key={v}
                className="py-2.5 px-3 rounded-2xl bg-[#FFFBF4] border border-[#EFE4D0] font-serif text-xs font-semibold text-[#5C5346] hover:border-[#D4B678] transition-colors"
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Creative Dual-Framed Event Type Cards */}
      <section className="py-14 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div
              onClick={() => router.push('/studio')}
              className="group cursor-pointer p-2 rounded-[32px] bg-gradient-to-br from-[#F3E5CA] via-white to-[#EFE1C6] shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative h-72 sm:h-80 rounded-[26px] overflow-hidden">
                <img
                  src="/ai_home/card_corporate.jpg"
                  alt="Corporate Events & Galas"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFF4E0]">
                    CORPORATE EVENTS &amp; GALAS
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Effortless event production
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D996] pt-1">
                    GET STARTED <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => router.push('/packages')}
              className="group cursor-pointer p-2 rounded-[32px] bg-gradient-to-br from-[#F6E2D8] via-white to-[#F2E4CC] shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative h-72 sm:h-80 rounded-[26px] overflow-hidden">
                <img
                  src="/ai_home/card_weddings.jpg"
                  alt="Weddings & Engagement"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFF4E0]">
                    WEDDINGS &amp; ENGAGEMENT
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Celebrate Love in Style
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D996] pt-1">
                    GET STARTED <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Explore Services (Light Pastel 8-Tile Visual Grid) */}
      <section className="py-14 bg-gradient-to-b from-[#FAF5EC] to-[#FFFDF9] border-t border-[#EFE5D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-9">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
              EXPLORE SERVICES
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-1">
              Everything for Your Celebration
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {exploreServices.map((srv) => (
              <Link
                key={srv.title}
                href={srv.href}
                className="group rounded-3xl bg-white p-2 border border-[#ECE0CC] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-40 rounded-2xl overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/95 text-[9px] font-bold uppercase tracking-wider text-[#8F6E22]">
                    {srv.tag}
                  </span>
                </div>
                <div className="px-2 py-2.5 flex items-center justify-between">
                  <span className="font-serif text-sm font-bold text-[#1E1A16] group-hover:text-[#B38E36] transition-colors">
                    {srv.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B38E36] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Packages with Quick Add to Cart */}
      <section className="py-14 bg-white border-t border-[#F0E8DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38E36] block">
                TRENDING COLLECTIONS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-0.5">
                Our top packages — Add to Cart or Customize
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#DFCCA8] bg-[#FFFBF4] text-xs font-bold text-[#8F6E22] hover:bg-[#B38E36] hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>VIEW ALL PACKAGES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-[#FFFDF9] border border-[#EAE0CE] hover:border-[#B38E36] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#F3ECE0]">
                    <img
                      src={pkg.coverImage || '/ai_home/card_weddings.jpg'}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#8F6E22] shadow-xs">
                      {pkg.tag || 'Package'}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-lg text-[#1E1A16]">{pkg.name}</h3>
                      <span className="text-sm font-bold text-[#B38E36] shrink-0">
                        AED {Number(pkg.priceAed ?? pkg.price ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5346] line-clamp-2">{pkg.blurb}</p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickAddToCart(pkg)}
                    className="flex-1 py-2.5 px-4 rounded-xl gold-gradient-btn text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    {addedPkgId === pkg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Cart!</span>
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
                    className="py-2.5 px-3.5 rounded-xl border border-[#E5D7BE] bg-white hover:border-[#B38E36] text-xs font-bold text-[#8F6E22]"
                  >
                    Add-ons →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose WED IT (5 Light Pillars) */}
      <section className="py-12 bg-[#FAF5EC] border-t border-[#EFE5D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
              WHY CHOOSE WED IT
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-1">
              UAE’s premier luxury event atelier with 4,800+ galas delivered
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-white border border-[#ECE0CC] flex flex-col items-center gap-2 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF1DF] text-[#B38E36] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider text-[#1E1A16]">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Light Champagne Pre-Footer CTA & Stats Band */}
      <section className="py-14 bg-gradient-to-br from-[#FFF9F0] via-[#FAF1E4] to-[#F7ECE2] border-t border-[#EAE0CE] text-[#1E1A16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E6D6BC]">
            <div className="text-center md:text-left">
              <p className="font-script text-2xl text-[#B38E36]">Ready When You Are</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1A16]">
                Your Event Is Just A Click Away!
              </h2>
              <p className="text-sm text-[#5C5346] mt-1">
                From AI ideas to execution, everything you need to celebrate — one light, seamless platform.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setPlannerOpen(true)}
                className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Plan with Event</span>
              </button>
              <button
                onClick={() => handleOpenRfq()}
                className="px-6 py-3 rounded-full border border-[#DFCCA8] bg-white hover:border-[#B38E36] text-[#1E1A16] text-xs sm:text-sm font-bold transition-colors shadow-xs"
              >
                Request Custom Quote
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-2xl bg-white/80 border border-[#ECE0CC]">
              <p className="font-serif text-3xl font-bold text-[#B38E36]">4,800+</p>
              <p className="text-xs text-[#5C5346] mt-1">Events Delivered</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 border border-[#ECE0CC]">
              <p className="font-serif text-3xl font-bold text-[#B38E36]">4.9★</p>
              <p className="text-xs text-[#5C5346] mt-1">Average Rating</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 border border-[#ECE0CC]">
              <p className="font-serif text-3xl font-bold text-[#B38E36]">100%</p>
              <p className="text-xs text-[#5C5346] mt-1">In-House Decor Stock</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 border border-[#ECE0CC]">
              <p className="font-serif text-3xl font-bold text-[#B38E36]">99%</p>
              <p className="text-xs text-[#5C5346] mt-1">On-Time Execution</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <AiPlannerWizard
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
        onOpenRfqWithData={(data) => handleOpenRfq(data)}
      />

      <RequirementFormModal
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        initialData={rfqInitialData}
      />

      <WhatsAppChatbotWidget
        onOpenPlanner={() => setPlannerOpen(true)}
        onOpenRfq={() => handleOpenRfq()}
      />
    </main>
  );
}
