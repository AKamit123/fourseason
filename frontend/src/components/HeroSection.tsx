'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search, Sparkles, Calendar, Compass } from 'lucide-react';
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

  const quickOccasions = isAr
    ? ['حفلات الزفاف', 'الهالدي والحناء', 'السانغيت والاستقبال', 'المناسبات الخاصة']
    : ['Royal Weddings', 'Haldi & Mehendi', 'Sangeet & Gala', 'Private Celebrations'];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/studio');
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F5EFE3] to-[#FAF8F5]"
    >
      {/* Subtle Luxury Ambient Glows */}
      <div className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-[#DFBE6F]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#E6D2AC]/25 blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Hafla-inspired Marketplace Hero + Instant Search Bar */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E2D4B7] text-[#785E1A] text-[11px] font-bold uppercase tracking-[0.18em] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#B38E36] animate-pulse" />
              <span>{isAr ? 'منصة تنظيم وتأجير ديكورات المناسبات في دبي' : "Dubai's Luxury Event Rental & Planning Hub"}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#1E1A16] tracking-tight leading-[1.08]">
              {isAr ? 'كل ما تحتاجه لتصميم ' : 'Everything to Style Your '}
              <span className="gold-gradient-text">
                {isAr ? 'احتفالك الملكي' : 'Unforgettable Celebration'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C5346] leading-relaxed max-w-xl">
              {isAr
                ? 'استأجر المنصات والزهور، خصّص الباقات مع الدي جي والمؤثرات الخاصة، وصمّم دعواتك الرقمية في مكان واحد.'
                : 'Rent in-house mandaps, stages & florals, customize curated packages with DJ & special effects, and launch digital RSVP invitations — all in one place.'}
            </p>

            {/* Hafla-Style Unified Search & Action Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="p-2 rounded-2xl bg-white border border-[#DFC89A] shadow-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl"
            >
              <div className="flex items-center gap-2.5 px-3 flex-1">
                <Search className="w-4 h-4 text-[#B38E36] shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة، زهور...' : 'Search mandaps, 7.3m stages, bars, packages...'}
                  className="w-full py-2 text-sm text-[#1E1A16] placeholder-[#8C8375] bg-transparent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="gold-gradient-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white flex items-center justify-center gap-2 shadow-sm shrink-0"
              >
                <span>{isAr ? 'استكشف الآن' : 'Explore Studio'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Occasion Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#785E1A] mr-1">
                {isAr ? 'شائع:' : 'Popular:'}
              </span>
              {quickOccasions.map((occ) => (
                <button
                  key={occ}
                  onClick={onOpenPlanner}
                  className="px-3 py-1 rounded-full bg-white/90 border border-[#E5D7B8] hover:border-[#B38E36] text-xs font-medium text-[#474036] hover:text-[#785E1A] transition-colors shadow-sm"
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Right: 3-Photo Editorial Collage (Hafla-style Visual Grid) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={onExploreStudio}
                className="col-span-2 group cursor-pointer rounded-3xl overflow-hidden border-2 border-[#E5D7B8] bg-white shadow-xl relative h-56"
              >
                <img
                  src="/reference_assets/luxury_mandap_twilight.jpg"
                  alt="Royal Mandap"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#F6EED8]">
                      {isAr ? 'مجموعة الزفاف' : 'Signature Setup'}
                    </span>
                    <p className="font-serif text-lg font-bold leading-tight">
                      {isAr ? 'منداب القصر الملكي' : 'Twilight Palace Mandap'}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/90 text-[#785E1A] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div
                onClick={() => router.push('/packages')}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-[#E5D7B8] bg-white shadow-md relative h-36"
              >
                <img
                  src="/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg"
                  alt="Curated Packages"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-white font-serif text-xs font-bold">
                  {isAr ? 'باقات جاهزة' : 'Curated Packages →'}
                </span>
              </div>

              <div
                onClick={onOpenPlanner}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-[#E5D7B8] bg-white shadow-md relative h-36"
              >
                <img
                  src="/reference_assets/hero_grecian_haldi.jpg"
                  alt="Plan with Event"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-white font-serif text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F6EED8]" />
                  {isAr ? 'خطط لمناسبتك' : 'Plan with Event'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
