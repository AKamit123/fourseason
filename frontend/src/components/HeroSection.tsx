'use client';

import React from 'react';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroSectionProps {
  onOpenPlanner: () => void;
  onExploreStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPlanner, onExploreStudio }) => {
  const { lang, t } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <section id="home" className="pt-28 sm:pt-32 pb-16 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Headline & 2 Primary Actions */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1E1A16] tracking-tight leading-[1.08]">
              {t('heroTitle1')}{' '}
              <span className="gold-gradient-text">{t('heroTitleGold')}</span>
            </h1>

            <p className="text-base text-[#5C5346] leading-relaxed max-w-lg">
              {isAr
                ? 'صمّم حفل زفافك في دبي مع مخزوننا الحصري من الديكورات الفاخرة ومنسق الذكاء الاصطناعي.'
                : 'Curate your Dubai celebration with our in-house luxury decor, AI concept studio, and bespoke invitations.'}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreStudio}
                className="gold-gradient-btn px-7 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all text-white"
              >
                <Compass className="w-4 h-4 text-white" />
                <span>{t('ctaExplore')}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                onClick={onOpenPlanner}
                className="px-6 py-3.5 rounded-xl border border-[#DDD5C7] hover:border-[#B38E36] text-[#1E1A16] bg-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#B38E36]" />
                <span>{t('ctaPlan')}</span>
              </button>
            </div>
          </div>

          {/* Right: Single Clean Visual (Click to open Studio) */}
          <div className="lg:col-span-6">
            <div
              onClick={onExploreStudio}
              className="group cursor-pointer rounded-3xl overflow-hidden border border-[#E8E0D2] bg-white shadow-lg"
            >
              <div className="relative h-72 sm:h-[380px] overflow-hidden">
                <img
                  src="/reference_assets/luxury_mandap_twilight.jpg"
                  alt="WED IT Luxury Mandap Showcase"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div>
                    <p className="font-serif text-xl font-bold">
                      {isAr ? 'منداب القصر الملكي' : 'Twilight Palace Mandap'}
                    </p>
                    <p className="text-xs text-white/85 mt-0.5">
                      {isAr ? 'اضغط لاستعراض التفاصيل' : 'Click to explore full studio'}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-[#1E1A16] flex items-center justify-center group-hover:bg-[#B38E36] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
