'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Lightbulb, Compass, CalendarCheck, Search, Wand2 } from 'lucide-react';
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
      className="relative pt-24 sm:pt-28 overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#FAF3E8] to-[#F7ECE2] text-[#1E1A16]"
    >
      {/* Soft Pastel Ambient Glows */}
      <div className="absolute -top-24 right-10 w-[460px] h-[460px] rounded-full bg-[#F3DFB8]/40 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-[380px] h-[380px] rounded-full bg-[#F7DFD4]/45 blur-[110px] pointer-events-none" />

      {/* Main Hero Row */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Light Editorial Copy, Pill CTA & Search */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E6D5B8] text-[#8F6E22] text-[11px] font-bold uppercase tracking-[0.2em] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#C89F43] animate-pulse" />
              <span>{isAr ? 'أتيليه المناسبات الفاخرة في دبي' : "Dubai's Luxury Event Atelier"}</span>
            </div>

            <p className="font-script text-2xl sm:text-3xl text-[#B38E36] leading-tight">
              {isAr ? 'حيث تتحول الأحلام إلى احتفالات خالدة' : 'Where Dreams Become Timeless Celebrations'}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-tight text-[#1E1A16]">
              {isAr ? 'اختبر تخطيط المناسبات ' : 'Experience AI Powered '}
              <span className="gold-gradient-text">
                {isAr ? 'بالذكاء الاصطناعي' : 'Event Planning'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C5346] leading-relaxed max-w-lg">
              {isAr
                ? 'من قبل خبراء التنظيم، مع مخزوننا الفاخر المتكامل، لكل تفاصيل احتفالك.'
                : 'By Expert Planners, with In-House Luxury Inventory, for Everything in Your Entire Celebration.'}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onOpenPlanner}
                className="gold-gradient-btn px-6 py-3 rounded-full text-white font-bold text-xs sm:text-sm tracking-wide flex items-center gap-3 shadow-lg shadow-[#B38E36]/20 transition-transform hover:scale-[1.02]"
              >
                <span>{isAr ? 'خطط لمناسبتك الآن' : 'PLAN WITH EVENT'}</span>
                <span className="w-6 h-6 rounded-full bg-white/25 text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                onClick={onExploreStudio}
                className="px-5 py-3 rounded-full border border-[#DFCCA8] bg-white/95 hover:bg-[#FAF4E6] text-[#1E1A16] font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#B38E36]" />
                <span>{isAr ? 'استوديو الديكور' : 'Explore AI Studio'}</span>
              </button>
            </div>

            {/* Clean Pill Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-2 p-1.5 rounded-full bg-white border border-[#E5D7BE] shadow-md flex items-center gap-2 max-w-md"
            >
              <Search className="w-4 h-4 text-[#B38E36] ml-3 shrink-0" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة...' : 'Search mandaps, stages, packages & more...'}
                className="flex-1 bg-transparent text-xs sm:text-sm text-[#1E1A16] placeholder-[#8C8375] py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs font-bold transition-colors"
              >
                {isAr ? 'بحث' : 'Search'}
              </button>
            </form>
          </div>

          {/* Right: Creative Layered Arch Visual + Floating Mini Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              {/* Outer Soft Champagne Arch Frame */}
              <div
                onClick={onExploreStudio}
                className="group cursor-pointer p-2.5 rounded-t-[160px] rounded-b-[32px] bg-gradient-to-b from-[#EEDBB8] via-white to-[#EAD4AF] shadow-2xl shadow-stone-300/50 border border-[#E6D3B3]"
              >
                <div className="relative rounded-t-[150px] rounded-b-[24px] overflow-hidden bg-white">
                  <img
                    src="/ai_home/hero_ai_celebration.jpg"
                    alt="AI Powered Luxury Celebration"
                    className="w-full h-72 sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#F9EED7]">
                        AI Studio Preview
                      </span>
                      <p className="font-serif text-lg sm:text-xl font-bold">
                        {isAr ? 'صمّم قاعتك بالذكاء الاصطناعي' : 'Combine & Visualize Your Decor'}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white text-[#8F6E22] flex items-center justify-center shadow-md group-hover:bg-[#B38E36] group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Creative Pill Cards */}
              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E6D5B8] shadow-lg absolute -left-6 top-16">
                <span className="w-8 h-8 rounded-xl bg-[#FAF1DF] text-[#B38E36] flex items-center justify-center">
                  <Wand2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#1E1A16]">Exact Item Merge</p>
                  <p className="text-[10px] text-[#786F62]">Live AI Preview</p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E6D5B8] shadow-lg absolute -right-4 bottom-20">
                <span className="w-8 h-8 rounded-xl bg-[#FBF0EC] text-[#B56F4F] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#1E1A16]">4,800+ Galas</p>
                  <p className="text-[10px] text-[#786F62]">In-House Decor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Feature Strip (Light Frosted Bar) */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md border-t border-b border-[#EAE0D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FAF1DF] text-[#B38E36] flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1E1A16]">{isAr ? 'أفكار مخصصة' : 'Ideas'}</p>
                <p className="text-[11px] text-[#5C5346]">
                  {isAr ? 'تصورات مصممة خصيصاً لرؤيتك.' : 'Personalized AI event concepts tailored to your vision.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FAF1DF] text-[#B38E36] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1E1A16]">{isAr ? 'تجهيز شامل' : 'Sourcing'}</p>
                <p className="text-[11px] text-[#5C5346]">
                  {isAr ? 'احجز القاعات والديكورات والدي جي بسهولة.' : 'Effortlessly book mandaps, stages, DJ & special effects.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FAF1DF] text-[#B38E36] flex items-center justify-center shrink-0">
                <CalendarCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1E1A16]">{isAr ? 'إدارة يوم الحفل' : 'Event Day Management'}</p>
                <p className="text-[11px] text-[#5C5346]">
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
