'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Lightbulb, Compass, CalendarCheck, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroSectionProps {
  onOpenPlanner: () => void;
  onExploreStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPlanner, onExploreStudio }) => {
  const router = useRouter();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [heroSearch, setHeroSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/studio');
  };

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 overflow-hidden bg-gradient-to-r from-[#8E472D] via-[#B56F4F] to-[#4E1E14] text-white"
    >
      {/* Main Hero Row (Hafla-style Full-Bleed Gradient + AI Visual) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Bold Headline, Search & Pill CTA */}
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-tight text-white">
              {isAr ? 'اختبر تخطيط المناسبات المدعوم بالذكاء الاصطناعي' : 'Experience AI Powered Event Planning'}
            </h1>

            <p className="text-sm sm:text-base text-[#FFF7F1]/90 leading-relaxed max-w-lg">
              {isAr
                ? 'من قبل خبراء التنظيم، مع مخزوننا الفاخر المتكامل، لكل تفاصيل احتفالك.'
                : 'By Expert Planners, with In-House Luxury Inventory, for Everything in Your Entire Celebration.'}
            </p>

            {/* Primary White Pill CTA (Exact Hafla Signature Style) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onOpenPlanner}
                className="px-6 py-3 rounded-full bg-white text-[#8E472D] hover:bg-[#FFF7F1] font-bold text-xs sm:text-sm tracking-wide flex items-center gap-3 shadow-xl transition-transform hover:scale-[1.02]"
              >
                <span>{isAr ? 'خطط لمناسبتك الآن' : 'PLAN WITH EVENT'}</span>
                <span className="w-7 h-7 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B56F4F] text-white flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                onClick={onExploreStudio}
                className="px-5 py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 backdrop-blur-sm transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#FFECE1]" />
                <span>{isAr ? 'استوديو الديكور' : 'Explore AI Studio'}</span>
              </button>
            </div>

            {/* Compact Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-2 p-1.5 rounded-full bg-white/95 shadow-lg flex items-center gap-2 max-w-md"
            >
              <Search className="w-4 h-4 text-[#8E472D] ml-3 shrink-0" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة...' : 'Search mandaps, stages, packages & more...'}
                className="flex-1 bg-transparent text-xs sm:text-sm text-[#1E1A16] placeholder-[#786F62] py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#4E1E14] text-white text-xs font-bold hover:bg-[#6E2C1E] transition-colors"
              >
                {isAr ? 'بحث' : 'Search'}
              </button>
            </form>
          </div>

          {/* Right: Bespoke AI-Generated Celebration Showcase */}
          <div className="lg:col-span-6">
            <div
              onClick={onExploreStudio}
              className="group cursor-pointer relative rounded-3xl overflow-hidden border-2 border-white/25 shadow-2xl bg-[#4E1E14]"
            >
              <img
                src="/ai_home/hero_ai_celebration.jpg"
                alt="AI Powered Luxury Celebration"
                className="w-full h-72 sm:h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/25 text-[10px] font-bold uppercase tracking-wider text-[#FFECE1] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#DFBE6F]" />
                <span>AI Concept Preview</span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <p className="font-serif text-lg sm:text-xl font-bold">
                    {isAr ? 'صمّم قاعتك بالذكاء الاصطناعي' : 'Combine & Visualize Your Decor'}
                  </p>
                  <p className="text-xs text-white/85">
                    {isAr ? 'اضغط لفتح استوديو التصميم' : 'Click to open Inventory Studio'}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-white text-[#4E1E14] flex items-center justify-center shadow-md">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Feature Strip inside Hero (Exact Hafla Structure) */}
      <div className="bg-black/20 backdrop-blur-sm border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-[#FFECE1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold">{isAr ? 'أفكار مخصصة' : 'Ideas'}</p>
                <p className="text-[11px] text-white/80">
                  {isAr ? 'تصورات مصممة خصيصاً لرؤيتك.' : 'Personalized AI event concepts tailored to your vision.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-[#FFECE1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold">{isAr ? 'تجهيز شامل' : 'Sourcing'}</p>
                <p className="text-[11px] text-white/80">
                  {isAr ? 'احجز القاعات والديكورات والدي جي بسهولة.' : 'Effortlessly book mandaps, stages, DJ & special effects.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarCheck className="w-5 h-5 text-[#FFECE1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold">{isAr ? 'إدارة يوم الحفل' : 'Event Day Management'}</p>
                <p className="text-[11px] text-white/80">
                  {isAr ? 'تنفيذ متكامل بأعلى معايير الفخامة.' : 'White-glove production crew for flawless execution.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
