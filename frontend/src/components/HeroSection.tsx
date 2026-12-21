'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Search } from 'lucide-react';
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
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] to-[#FAF5EC] text-[#1E1A16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#9E7C2B]">
              {isAr ? 'أتيليه المناسبات الفاخرة في دبي' : "Dubai's Luxury Event Atelier"}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight text-[#1E1A16]">
              {isAr ? 'صمّم احتفالك ' : 'Design Your Grand '}
              <span className="gold-gradient-text">
                {isAr ? 'بلمسة فاخرة' : 'Celebration'}
              </span>
            </h1>

            <p className="text-base text-[#5C5346] leading-relaxed max-w-md">
              {isAr
                ? 'اختر من مخزوننا الفاخر، وشاهد التصميم بالذكاء الاصطناعي في لحظات.'
                : 'Curate in-house luxury decor, preview your setup with AI, and book bespoke packages effortlessly.'}
            </p>

            {/* Clean Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={onExploreStudio}
                className="gold-gradient-btn px-7 py-3.5 rounded-full text-white font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2.5 shadow-md shadow-[#B38E36]/20 transition-transform hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'استكشف الاستوديو' : 'Explore AI Studio'}</span>
              </button>

              <button
                onClick={onOpenPlanner}
                className="px-6 py-3.5 rounded-full border border-[#DFCCA8] bg-white hover:bg-[#FAF4E6] text-[#1E1A16] font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors"
              >
                <span>{isAr ? 'خطط لمناسبتك' : 'Plan With Event'}</span>
                <ArrowRight className="w-4 h-4 text-[#B38E36]" />
              </button>
            </div>

            {/* Minimal Search */}
            <form
              onSubmit={handleSearch}
              className="pt-2 flex items-center gap-2 max-w-md"
            >
              <div className="flex-1 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#E6D9C3] shadow-xs">
                <Search className="w-4 h-4 text-[#B38E36] shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة...' : 'Search mandaps, stages, floral decor...'}
                  className="w-full bg-transparent text-sm text-[#1E1A16] placeholder-[#9B9183] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs font-bold transition-colors"
              >
                {isAr ? 'بحث' : 'Search'}
              </button>
            </form>
          </div>

          {/* Right: Clean Uncluttered Luxury Showcase */}
          <div className="lg:col-span-6">
            <div
              onClick={onExploreStudio}
              className="group cursor-pointer relative rounded-[32px] overflow-hidden shadow-2xl shadow-stone-300/40 border border-[#EAE0CE] bg-white"
            >
              <img
                src="/ai_home/hero_ai_celebration.jpg"
                alt="Luxury Celebration Setup"
                className="w-full h-80 sm:h-[440px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <p className="font-serif text-lg sm:text-xl font-semibold">
                  {isAr ? 'تصميم مباشر من مخزوننا' : 'Visualize Your Real Decor Setup'}
                </p>
                <span className="w-9 h-9 rounded-full bg-white/95 text-[#8F6E22] flex items-center justify-center shadow-sm group-hover:bg-[#B38E36] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
