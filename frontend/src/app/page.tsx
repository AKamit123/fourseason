'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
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
          title: 'استوديو الديكور',
          subtitle: 'تصفح المنصات والزهور واصنع تصورك',
          image: '/reference_assets/hero_mandap_red.jpg',
        },
        {
          href: '/packages',
          title: 'الباقات الفاخرة',
          subtitle: 'باقات مصممة لكل حجم احتفال',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
        },
        {
          href: '/invitations',
          title: 'دعوات الزفاف',
          subtitle: 'دعوات رقمية مخصصة وتأكيد الحضور',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
        },
        {
          href: '/portfolio',
          title: 'أعمالنا السابقة',
          subtitle: 'حفلات ومناسبات مختارة في دبي',
          image: '/reference_assets/hero_grecian_haldi.jpg',
        },
      ]
    : [
        {
          href: '/studio',
          title: 'Inventory Studio',
          subtitle: 'Browse mandaps, stages & decor',
          image: '/reference_assets/hero_mandap_red.jpg',
        },
        {
          href: '/packages',
          title: 'Curated Packages',
          subtitle: 'Tiered wedding collections',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
        },
        {
          href: '/invitations',
          title: 'Digital Invitations',
          subtitle: 'Custom suites & live RSVP',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
        },
        {
          href: '/portfolio',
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

      {/* 1. Clean Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Simple Click-to-Explore Collections */}
      <section className="py-14 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16]">
                {isAr ? 'استكشف خدماتنا' : 'Explore WED IT'}
              </h2>
              <p className="text-sm text-[#5C5346] mt-1">
                {isAr ? 'اختر أي قسم لعرض التفاصيل الكاملة.' : 'Select any section below to view full details.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-[#FAF8F5] border border-[#E8E0D2] hover:border-[#B38E36] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-[#EAE3D6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#1E1A16] group-hover:text-[#8F6E22] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5346] mt-0.5">{item.subtitle}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#B38E36] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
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
