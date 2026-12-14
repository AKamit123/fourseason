'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AiPlannerWizard } from '@/components/AiPlannerWizard';
import { RequirementFormModal } from '@/components/RequirementFormModal';
import { WhatsAppChatbotWidget } from '@/components/WhatsAppChatbotWidget';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function HomePage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqInitialData, setRfqInitialData] = useState<any | null>(null);

  const collections = isAr
    ? [
        {
          href: '/studio',
          tag: '٠١ · استوديو',
          title: 'استوديو الديكور',
          subtitle: 'تصفح المنصات والزهور واصنع تصورك',
          image: '/reference_assets/hero_mandap_red.jpg',
        },
        {
          href: '/packages',
          tag: '٠٢ · الباقات',
          title: 'الباقات الفاخرة',
          subtitle: 'باقات مصممة لكل حجم احتفال',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
        },
        {
          href: '/invitations',
          tag: '٠٣ · الدعوات',
          title: 'دعوات الزفاف',
          subtitle: 'دعوات رقمية مخصصة وتأكيد الحضور',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
        },
        {
          href: '/portfolio',
          tag: '٠٤ · أعمالنا',
          title: 'أعمالنا السابقة',
          subtitle: 'حفلات ومناسبات مختارة في دبي',
          image: '/reference_assets/hero_grecian_haldi.jpg',
        },
      ]
    : [
        {
          href: '/studio',
          tag: '01 · Atelier',
          title: 'Inventory Studio',
          subtitle: 'Browse mandaps, stages & decor',
          image: '/reference_assets/hero_mandap_red.jpg',
        },
        {
          href: '/packages',
          tag: '02 · Bundles',
          title: 'Curated Packages',
          subtitle: 'Pre-styled luxury tiers & add-ons',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
        },
        {
          href: '/invitations',
          tag: '03 · Stationery',
          title: 'Digital Invitations',
          subtitle: 'Custom suites & live RSVP',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
        },
        {
          href: '/portfolio',
          tag: '04 · Showcase',
          title: 'Portfolio',
          subtitle: 'Real Dubai celebrations',
          image: '/reference_assets/hero_grecian_haldi.jpg',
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
    <main className="min-h-screen bg-[#FAF8F5] text-[#1E1A16]">
      <Navbar
        onOpenPlanner={() => setPlannerOpen(true)}
        onOpenRfq={() => handleOpenRfq()}
      />

      {/* 1. Decorative Luxury Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* Ornamental Gold Divider */}
      <div className="bg-[#FAF8F5] flex items-center justify-center py-2">
        <div className="flex items-center gap-3 w-full max-w-md px-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4B678]" />
          <Sparkles className="w-4 h-4 text-[#B38E36]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4B678]" />
        </div>
      </div>

      {/* 2. Decorative Click-to-Explore Collections */}
      <section className="py-14 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38E36] block mb-1.5">
              {isAr ? 'مجموعاتنا الحصرية' : 'Curated Experiences'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1A16]">
              {isAr ? 'استكشف خدماتنا' : 'Explore WED IT'}
            </h2>
            <p className="text-sm text-[#5C5346] mt-1.5">
              {isAr ? 'اختر أي قسم لعرض التفاصيل الكاملة.' : 'Select any experience below to view full details.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-3xl bg-[#FAF8F5] border border-[#E5D7B8] hover:border-[#B38E36] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#EAE3D6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E2D4B7] text-[10px] font-bold uppercase tracking-wider text-[#785E1A]">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#1E1A16] group-hover:text-[#8F6E22] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5346] mt-0.5">{item.subtitle}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white border border-[#E2D4B7] flex items-center justify-center text-[#B38E36] shrink-0 group-hover:bg-[#B38E36] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Decorative Gold-Bordered Atelier Banner */}
      <section className="py-12 bg-[#FAF8F5] border-t border-[#E8E0D2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-[#FDF9F0] via-white to-[#FDF9F0] border border-[#DFC89A] shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="font-script text-2xl text-[#9C7A2A]">
                {isAr ? 'دبي · أتلانتس · بولغري · أرماني' : 'Atlantis · Bulgari · Armani Hotel'}
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#1E1A16] mt-0.5">
                {isAr ? 'لنصمم احتفالك الاستثنائي معاً' : 'Begin Your Bespoke Celebration'}
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setPlannerOpen(true)}
                className="gold-gradient-btn px-6 py-3 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'خطط لمناسبتك' : 'Plan with Event'}</span>
              </button>
              <button
                onClick={() => handleOpenRfq()}
                className="px-6 py-3 rounded-xl border border-[#D9C69E] bg-white text-[#1E1A16] text-xs font-bold hover:border-[#B38E36] transition-colors"
              >
                {isAr ? 'طلب عرض سعر' : 'Get Quote'}
              </button>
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
