'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Search } from 'lucide-react';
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
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 overflow-hidden bg-[#18130F] text-[#1E1A16]"
    >
      {/* Full-Width Vivid Luxury Beach Background Banner */}
      <img
        src="/ai_home/beach_wedding_banner.jpg"
        alt="Luxury Beach Celebration"
        className="absolute inset-0 w-full h-full object-cover brightness-[0.88] contrast-[1.08]"
      />
      {/* Soft Light Gradient on Left for Text Readability, Clear Vivid Beach on Right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,253,249,0.88) 0%, rgba(250,243,232,0.72) 42%, rgba(24,19,15,0.10) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <p className="font-script text-2xl sm:text-3xl text-[#9E7822]">
              {isAr ? 'حيث تتحول الأحلام إلى احتفالات خالدة' : 'Where Dreams Become Timeless Celebrations'}
            </p>

            <h1 className="font-serif text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#1E1A16]">
              {isAr ? 'صمّم احتفالك ' : 'Design Your Grand '}
              <span className="gold-gradient-text block sm:inline">
                {isAr ? 'بلمسة فاخرة' : 'Celebration'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#2D261E] max-w-lg font-medium leading-relaxed">
              {isAr
                ? 'اختر من مخزوننا الفاخر، وشاهد التصميم بالذكاء الاصطناعي بزاوية 16:9، وأرسل دعوات رقمية فاخرة.'
                : 'Curate real in-house luxury decor, preview your full venue in 16:9 with AI, send digital RSVP invitations, and export instant client proposals.'}
            </p>

            {/* Primary Pill CTAs */}
            <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 pt-1">
              <button
                onClick={onExploreStudio}
                className="gold-gradient-btn px-7 py-3.5 rounded-full text-white font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-black/30 transition-transform hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'استكشف الاستوديو' : 'Explore AI Studio'}</span>
              </button>

              <button
                onClick={() => router.push('/packages')}
                className="px-7 py-3.5 rounded-full bg-white/95 border border-[#DFCCA8] hover:bg-[#FAF4E6] text-[#1E1A16] font-semibold text-xs sm:text-sm transition-colors text-center shadow-md"
              >
                {isAr ? 'تصفح الباقات' : 'Browse Packages'}
              </button>
            </div>

            {/* Unified Pill Search Bar */}
            <form onSubmit={handleSearch} className="pt-1 max-w-md">
              <div className="flex items-center gap-2 p-1.5 rounded-full bg-white/95 border border-[#E6D9C3] shadow-lg">
                <Search className="w-4 h-4 text-[#B38E36] ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة...' : 'Search mandaps, stages, floral decor, DJ...'}
                  className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-[#1E1A16] placeholder-[#9B9183] py-1 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs font-bold transition-colors shrink-0"
                >
                  {isAr ? 'بحث' : 'Search'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
