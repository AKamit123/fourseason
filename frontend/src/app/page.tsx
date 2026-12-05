'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Compass, ShieldCheck, Sparkles, Wand2, Star } from 'lucide-react';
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
    dimensions: '6.0m × 4.5m',
    price: 'AED 32,000',
    image: '/reference_assets/hero_mandap_red.jpg',
  },
  {
    name: 'Stepped Curved Wave Screen Stage',
    category: 'Stages & Backdrops',
    dimensions: '7.3m Wide',
    price: 'AED 42,000',
    image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
  },
  {
    name: 'Art Deco Versace Gold Bar',
    category: 'Designer Bars',
    dimensions: '5.9m Span',
    price: 'AED 19,500',
    image: '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg',
  },
  {
    name: 'Grecian Roman Column Haldi',
    category: 'Outdoor & Haldi',
    dimensions: 'Custom Courtyard',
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
        { name: 'منداب الورد الأحمر الملكي', category: 'المنداب والأجنحة', dimensions: '٦.٠م × ٤.٥م', price: 'AED 32,000', image: '/reference_assets/hero_mandap_red.jpg' },
        { name: 'مسرح الموجة المنحني المتدرج', category: 'المسارح والخلفيات', dimensions: 'عرض ٧.٣م', price: 'AED 42,000', image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg' },
        { name: 'بار فيرساتشي الذهبي آرت ديكو', category: 'البارات الفاخرة', dimensions: 'امتداد ٥.٩م', price: 'AED 19,500', image: '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg' },
        { name: 'هالدي الأعمدة الرومانية', category: 'الهواء الطلق والهالدي', dimensions: 'فناء مخصص', price: 'AED 24,000', image: '/reference_assets/hero_grecian_haldi.jpg' },
      ]
    : SIGNATURE_PREVIEW_ITEMS;

  const howItWorks = isAr
    ? [
        { step: '01', icon: Compass, title: 'اختر قطع الديكور', desc: 'تصفح الكتالوج الحقيقي بمقاسات هندسية دقيقة وأضف القطع لتصميمك.' },
        { step: '02', icon: Wand2, title: 'تصوّر التصميم فوراً', desc: 'جرّب التنسيقات وخطط لمناسبتك بالذكاء الاصطناعي في ثوانٍ.' },
        { step: '03', icon: ShieldCheck, title: 'احجز موعدك بثقة', desc: 'اطلب عرض السعر واحجز تاريخ حفلك مع ضمان عدم التعارض.' },
      ]
    : [
        { step: '01', icon: Compass, title: 'Pick Real Decor', desc: 'Browse in-house mandaps, stages, bars, and florals with exact dimensions.' },
        { step: '02', icon: Wand2, title: 'Visualize & Plan', desc: 'Combine items in Inventory Studio or use our AI Planner for instant concepts.' },
        { step: '03', icon: ShieldCheck, title: 'Lock Date & Book', desc: 'Request a quote with transparent AED pricing and conflict-free date locking.' },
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

      {/* 1. Editorial Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Signature Inventory Preview */}
      <section className="py-16 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F6EED8] border border-[#E2D4B7] text-[#785E1A] text-[11px] font-bold uppercase tracking-widest">
                <Compass className="w-3.5 h-3.5 text-[#B38E36]" />
                {t('curatedKicker')}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1A16]">
                {t('curatedTitle')}
              </h2>
              <p className="text-sm text-[#474036]">
                {t('curatedDesc')}
              </p>
            </div>

            <Link
              href="/studio"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1E1A16] text-white hover:bg-[#B38E36] transition-colors text-xs sm:text-sm font-bold shadow-md self-start md:self-auto"
            >
              <span>{t('openFullStudio')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewItems.map((item, idx) => (
              <Link
                key={idx}
                href="/studio"
                className="group rounded-3xl bg-[#FAF8F5] border border-[#E8E0D2] hover:border-[#B38E36]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-[#EAE3D6]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E2D4B7] text-[10px] font-bold text-[#785E1A] uppercase">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#1E1A16] group-hover:text-[#8F6E22] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-xs text-[#786F62] block mt-1">{item.dimensions}</span>
                  </div>
                  <div className="pt-3 border-t border-[#E8E0D2] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#8F6E22]">{item.price}</span>
                    <span className="text-[#474036] font-semibold">{t('customize')} →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Simple 3-Step Workflow + Atelier & Invitations Spotlight */}
      <section className="py-16 bg-[#F4EFE6] border-t border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Clean 3-step bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {howItWorks.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="p-6 rounded-3xl bg-white border border-[#E8E0D2] shadow-sm flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F6EED8] border border-[#E2D4B7] flex items-center justify-center text-[#B38E36] flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#B38E36]">
                      Step {s.step}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#1E1A16] mt-0.5">{s.title}</h3>
                    <p className="text-xs text-[#474036] mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2 Editorial Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="group rounded-[28px] overflow-hidden border border-[#E8E0D2] bg-white shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row">
              <div className="relative sm:w-5/12 h-56 sm:h-auto overflow-hidden">
                <img
                  src="/reference_assets/luxury_atelier_suite.jpg"
                  alt="Four Seasons Dubai Bridal & Design Atelier"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E2D4B7] text-[10px] font-bold uppercase tracking-wider text-[#785E1A]">
                  {t('atelierSuiteTag')}
                </span>
              </div>
              <div className="p-6 sm:w-7/12 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-bold text-[#1E1A16]">
                    {t('atelierSuiteTitle')}
                  </h3>
                  <p className="text-xs text-[#474036] leading-relaxed">
                    {t('atelierSuiteDesc')}
                  </p>
                </div>
                <button
                  onClick={() => handleOpenRfq('Private Atelier Consultation')}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#785E1A] hover:text-[#B38E36] transition-colors self-start"
                >
                  <span>{t('bookConsult')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="group rounded-[28px] overflow-hidden border border-[#E8E0D2] bg-white shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row">
              <div className="relative sm:w-5/12 h-56 sm:h-auto overflow-hidden">
                <img
                  src="/reference_assets/luxury_royal_invite_box.jpg"
                  alt="Heirloom Gold-Foil Wedding Invitations & Digital RSVP"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E2D4B7] text-[10px] font-bold uppercase tracking-wider text-[#785E1A]">
                  {t('stationeryTag')}
                </span>
              </div>
              <div className="p-6 sm:w-7/12 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-bold text-[#1E1A16]">
                    {t('stationeryTitle')}
                  </h3>
                  <p className="text-xs text-[#474036] leading-relaxed">
                    {t('stationeryDesc')}
                  </p>
                </div>
                <Link
                  href="/invitations"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#785E1A] hover:text-[#B38E36] transition-colors self-start"
                >
                  <span>{t('designInvite')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Compact Trust Bar + CTA */}
      <section className="py-12 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex text-[#B38E36]">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#474036]">
              <strong className="text-[#1E1A16]">Trusted across 150+ Dubai Luxury Weddings</strong> · Atlantis The Royal · Armani Hotel · Bulgari Resort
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
            <button
              onClick={() => handleOpenRfq()}
              className="px-5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-[#1E1A16] text-xs font-bold hover:border-[#B38E36] transition-colors"
            >
              {isAr ? 'طلب عرض سعر' : 'Get Custom Quote'}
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
