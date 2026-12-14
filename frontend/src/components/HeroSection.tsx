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
    <section id="home" className="relative pt-28 sm:pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F7F1E5] to-[#FAF8F5]">
      {/* Subtle Luxury Ambient Glows */}
      <div className="absolute -top-20 -right-32 w-[440px] h-[440px] rounded-full bg-[#DFBE6F]/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-32 w-[380px] h-[380px] rounded-full bg-[#E6D2AC]/25 blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Decorative Luxury Editorial Copy */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E2D4B7] text-[#785E1A] text-[11px] font-bold uppercase tracking-[0.18em] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#B38E36] animate-pulse" />
              <span>{isAr ? 'أتيليه دبي للمناسبات الفاخرة' : 'Dubai Luxury Events Atelier'}</span>
            </div>

            <p className="font-script text-2xl sm:text-3xl text-[#9C7A2A] leading-tight">
              {isAr ? 'احتفالات ملكية مصممة بإتقان' : 'Crafted for Royal Celebrations'}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1E1A16] tracking-tight leading-[1.08]">
              {t('heroTitle1')}{' '}
              <span className="gold-gradient-text">{t('heroTitleGold')}</span>
            </h1>

            <p className="text-base text-[#5C5346] leading-relaxed max-w-lg">
              {isAr
                ? 'صمّم حفل زفافك في دبي مع مخزوننا الحصري من الديكورات الفاخرة ومنسق الذكاء الاصطناعي.'
                : 'Curate your Dubai celebration with our in-house luxury decor, AI concept studio, and bespoke invitations.'}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onExploreStudio}
                className="gold-gradient-btn px-7 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg hover:scale-[1.01] transition-all text-white"
              >
                <Compass className="w-4 h-4 text-white" />
                <span>{t('ctaExplore')}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                onClick={onOpenPlanner}
                className="px-6 py-3.5 rounded-2xl border border-[#D9C69E] hover:border-[#B38E36] text-[#1E1A16] bg-white/95 hover:bg-[#FAF4E6] font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#B38E36]" />
                <span>{t('ctaPlan')}</span>
              </button>
            </div>
          </div>

          {/* Right: Gold-Framed Luxury Visual */}
          <div className="lg:col-span-6">
            <div
              onClick={onExploreStudio}
              className="group cursor-pointer p-2 rounded-[34px] bg-gradient-to-br from-[#E6D1A5] via-[#FAF6EE] to-[#D4B678] shadow-2xl shadow-stone-300/60"
            >
              <div className="rounded-[26px] overflow-hidden border border-[#E8DEC8] bg-white">
                <div className="relative h-72 sm:h-[390px] overflow-hidden">
                  <img
                    src="/reference_assets/luxury_mandap_twilight.jpg"
                    alt="WED IT Luxury Mandap Showcase"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#E2D4B7] text-[10px] font-bold uppercase tracking-widest text-[#785E1A]">
                    {isAr ? 'مجموعة مميزة' : 'Signature Setup'}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                    <div>
                      <p className="font-serif text-xl sm:text-2xl font-bold drop-shadow">
                        {isAr ? 'منداب القصر الملكي' : 'Twilight Palace Mandap'}
                      </p>
                      <p className="text-xs text-[#F6EED8] mt-0.5">
                        {isAr ? 'اضغط لاستعراض التفاصيل' : 'Click to explore full studio'}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-white/95 text-[#785E1A] flex items-center justify-center group-hover:bg-[#B38E36] group-hover:text-white transition-colors shadow-md">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
