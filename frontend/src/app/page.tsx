'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AiPlannerWizard } from '@/components/AiPlannerWizard';
import { RequirementFormModal } from '@/components/RequirementFormModal';
import { WhatsAppChatbotWidget } from '@/components/WhatsAppChatbotWidget';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

const SIGNATURE_PREVIEW_ITEMS = [
  {
    name: 'Royal Red Naomi Rose Mandap',
    category: 'Mandaps & Pavilions',
    price: 'AED 32,000',
    image: '/reference_assets/hero_mandap_red.jpg',
  },
  {
    name: 'Stepped Curved Wave Screen Stage',
    category: 'Stages & Backdrops',
    price: 'AED 42,000',
    image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
  },
  {
    name: 'Art Deco Versace Gold Bar',
    category: 'Designer Bars',
    price: 'AED 19,500',
    image: '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg',
  },
  {
    name: 'Grecian Roman Column Haldi',
    category: 'Outdoor & Haldi',
    price: 'AED 24,000',
    image: '/reference_assets/hero_grecian_haldi.jpg',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const isAr = lang === 'ar';
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqInitialData, setRfqInitialData] = useState<any | null>(null);

  const previewItems = isAr
    ? [
        { name: 'منداب الورد الأحمر الملكي', category: 'المنداب والأجنحة', price: 'AED 32,000', image: '/reference_assets/hero_mandap_red.jpg' },
        { name: 'مسرح الموجة المنحني المتدرج', category: 'المسارح والخلفيات', price: 'AED 42,000', image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg' },
        { name: 'بار فيرساتشي الذهبي آرت ديكو', category: 'البارات الفاخرة', price: 'AED 19,500', image: '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg' },
        { name: 'هالدي الأعمدة الرومانية', category: 'الهواء الطلق والهالدي', price: 'AED 24,000', image: '/reference_assets/hero_grecian_haldi.jpg' },
      ]
    : SIGNATURE_PREVIEW_ITEMS;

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

      {/* 2. Signature Inventory (4 Essential Pieces) */}
      <section className="py-14 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16]">
                {t('curatedTitle')}
              </h2>
              <p className="text-sm text-[#5C5346] mt-1">
                {t('curatedDesc')}
              </p>
            </div>

            <Link
              href="/studio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E1A16] text-white hover:bg-[#B38E36] transition-colors text-xs sm:text-sm font-bold self-start sm:self-auto"
            >
              <Compass className="w-4 h-4" />
              <span>{t('openFullStudio')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewItems.map((item, idx) => (
              <Link
                key={idx}
                href="/studio"
                className="group rounded-2xl bg-[#FAF8F5] border border-[#E8E0D2] hover:border-[#B38E36] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#EAE3D6]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#785E1A]">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-serif font-bold text-sm text-[#1E1A16] group-hover:text-[#8F6E22] transition-colors">
                    {item.name}
                  </h3>
                  <div className="pt-3 mt-2 border-t border-[#E8E0D2] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#8F6E22]">{item.price}</span>
                    <span className="text-[#474036] font-semibold">{t('customize')} →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Simple Bottom Action Bar */}
      <section className="py-10 bg-[#F4EFE6] border-t border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#1E1A16]">
              {isAr ? 'جاهز لتصميم مناسبتك؟' : 'Ready to plan your celebration?'}
            </h3>
            <p className="text-xs text-[#5C5346] mt-0.5">
              {isAr ? 'جرّب منسق الذكاء الاصطناعي أو اطلب عرض سعر مخصص.' : 'Try our AI Planner, design digital invitations, or request a custom quote.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setPlannerOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#B38E36] text-white text-xs font-bold hover:bg-[#9C7A2A] transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'خطط بالذكاء الاصطناعي' : 'Plan with AI'}</span>
            </button>
            <Link
              href="/invitations"
              className="px-5 py-2.5 rounded-xl border border-[#DDD5C7] bg-white text-[#1E1A16] text-xs font-bold hover:border-[#B38E36] transition-colors"
            >
              {isAr ? 'دعوات الزفاف' : 'Invitations'}
            </Link>
            <button
              onClick={() => handleOpenRfq()}
              className="px-5 py-2.5 rounded-xl border border-[#DDD5C7] bg-white text-[#1E1A16] text-xs font-bold hover:border-[#B38E36] transition-colors"
            >
              {isAr ? 'طلب عرض سعر' : 'Get Quote'}
            </button>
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
