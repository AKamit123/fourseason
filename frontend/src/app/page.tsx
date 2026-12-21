'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ShoppingBag, Check } from 'lucide-react';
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

  const curatedCollections = [
    {
      title: isAr ? 'المنداب والمسارح' : 'Mandaps & Stages',
      image: '/inventory_v2/hindu-wedding-mandap.jpg',
      href: '/studio',
    },
    {
      title: isAr ? 'تنسيق الزهور' : 'Floral & Decor',
      image: '/inventory_v2/haldi-centerpiece.jpg',
      href: '/studio',
    },
    {
      title: isAr ? 'الباقات والخدمات' : 'Packages & Add-ons',
      image: '/ai_home/card_weddings.jpg',
      href: '/packages',
    },
    {
      title: isAr ? 'دعوات رقمية' : 'Digital Invitations',
      image: '/reference_assets/luxury_royal_invite_box.jpg',
      href: '/invitations',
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

      {/* 1. Clean Light Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Subtle Typographic Venues Line (No Cluttered Boxes) */}
      <section className="py-5 sm:py-7 bg-white border-y border-[#F0E8DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-2 text-[11px] sm:text-xs font-serif text-[#8C8375] text-center">
          <span className="w-full sm:w-auto text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-[#B38E36]">
            Trusted At
          </span>
          <span>Atlantis The Royal</span>
          <span>Armani Hotel</span>
          <span>Bulgari Resort</span>
          <span>Palazzo Versace</span>
          <span>Madinat Jumeirah</span>
        </div>
      </section>

      {/* 3. Curated Collections (Responsive 2-col Mobile / 4-col Desktop) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-10 gap-3">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
                {isAr ? 'استكشف' : 'EXPLORE'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-1">
                {isAr ? 'كل ما تحتاجه لاحتفالك' : 'Curated For Your Celebration'}
              </h2>
            </div>
            <Link
              href="/studio"
              className="text-xs font-bold text-[#8F6E22] hover:text-[#1E1A16] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <span>View Full Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
            {curatedCollections.map((item) => (
              <Link key={item.title} href={item.href} className="group block">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5EFE4] aspect-square sm:aspect-[4/5] mb-2.5 sm:mb-3.5 shadow-sm group-hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-center justify-between px-0.5 sm:px-1 gap-1">
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#1E1A16] group-hover:text-[#B38E36] transition-colors truncate">
                    {item.title}
                  </h3>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B38E36] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Packages (Responsive 1-col Mobile / 2-col Tablet / 3-col Desktop) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF5EC] border-t border-[#EFE5D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-10 gap-3">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-[#B38E36] block">
                PACKAGES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-1">
                Signature Event Packages
              </h2>
            </div>
            <Link
              href="/packages"
              className="text-xs font-bold text-[#8F6E22] hover:text-[#1E1A16] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <span>All Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {packages.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-2xl sm:rounded-3xl bg-white border border-[#EDE3D2] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 sm:h-56 overflow-hidden bg-[#F3ECE0]">
                    <img
                      src={pkg.coverImage || '/ai_home/card_weddings.jpg'}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif font-bold text-base sm:text-lg text-[#1E1A16]">{pkg.name}</h3>
                      <span className="text-xs sm:text-sm font-bold text-[#B38E36] shrink-0">
                        AED {Number(pkg.priceAed ?? pkg.price ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6255] line-clamp-2 leading-relaxed">{pkg.blurb}</p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuickAddToCart(pkg)}
                    className="flex-1 py-2.5 px-4 rounded-full gold-gradient-btn text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    {addedPkgId === pkg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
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
                    className="py-2.5 px-4 rounded-full border border-[#E5D7BE] hover:border-[#B38E36] text-xs font-semibold text-[#5C5346]"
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
      <section className="py-14 sm:py-20 bg-white border-t border-[#EFE5D5] text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4 sm:space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1A16]">
            Ready to design your celebration?
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5346]">
            Start with our AI Decor Studio or speak directly with our Dubai event concierge.
          </p>
          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setPlannerOpen(true)}
              className="gold-gradient-btn px-7 py-3 rounded-full text-white text-xs sm:text-sm font-bold shadow-md"
            >
              Plan With Event
            </button>
            <button
              onClick={() => handleOpenRfq()}
              className="px-7 py-3 rounded-full border border-[#DFCCA8] bg-[#FFFDF9] hover:border-[#B38E36] text-[#1E1A16] text-xs sm:text-sm font-semibold transition-colors"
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
        onRequestQuote={(data) => {
          setPlannerOpen(false);
          handleOpenRfq(data);
        }}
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
