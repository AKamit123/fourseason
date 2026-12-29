'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Search, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { api } from '@/lib/api';
import { DEMO_ITEMS, DEMO_PACKAGES } from '@/lib/demoData';

interface HeroSectionProps {
  onOpenPlanner: () => void;
  onExploreStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPlanner, onExploreStudio }) => {
  const router = useRouter();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [heroSearch, setHeroSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [catalogItems, setCatalogItems] = useState<any[]>(DEMO_ITEMS);
  const searchBoxRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, []);

  useEffect(() => {
    api
      .getItems({ limit: 100 })
      .then((res) => {
        if (Array.isArray(res?.items) && res.items.length > 0) {
          setCatalogItems(res.items);
        }
      })
      .catch(() => {});
  }, []);

  const suggestions = useMemo(() => {
    const q = heroSearch.trim().toLowerCase();
    if (!q) return [];
    const normalized = q.replace(/\bmantap\b|\bmandapam\b/g, 'mandap').replace(/\bmehndi\b/g, 'mehendi');
    const terms = normalized.split(/\s+/).filter(Boolean);

    const matchedItems = catalogItems
      .filter((it) => {
        const hay = `${it.name || ''} ${it.theme || ''} ${it.category?.name || ''}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 5)
      .map((it) => ({
        id: it.id,
        title: it.name,
        sub: `${it.category?.name || 'Decor'} · ${it.theme || 'Luxury'}`,
        image: it.coverImage || '/inventory_v2/hindu-wedding-mandap.jpg',
        href: `/studio?q=${encodeURIComponent(it.name)}`,
      }));

    const matchedPkgs = DEMO_PACKAGES.filter((p) => {
      const hay = `${p.name || ''} ${p.blurb || ''} ${p.tag || ''}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    })
      .slice(0, 2)
      .map((p) => ({
        id: p.id,
        title: p.name,
        sub: `Package · AED ${Number(p.priceAed || 0).toLocaleString()}`,
        image: p.coverImage || '/ai_home/card_weddings.jpg',
        href: '/packages',
      }));

    return [...matchedItems, ...matchedPkgs];
  }, [heroSearch, catalogItems]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    setSearchFocused(false);
    router.push(q ? `/studio?q=${encodeURIComponent(q)}` : '/studio');
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 bg-[#18130F] text-white"
    >
      {/* Full-Width Rich Darkened Luxury Beach Background Banner */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/ai_home/beach_wedding_banner.jpg"
          alt="Luxury Beach Celebration"
          className="w-full h-full object-cover brightness-[0.82] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16110D]/88 via-[#16110D]/55 to-[#16110D]/25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <p className="font-script text-2xl sm:text-3xl text-[#F2D17B] drop-shadow-sm">
              {isAr ? 'حيث تتحول الأحلام إلى احتفالات خالدة' : 'Where Dreams Become Timeless Celebrations'}
            </p>

            <h1 className="font-serif text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-md">
              {isAr ? 'صمّم احتفالك ' : 'Design Your Grand '}
              <span className="text-[#E8C56E] block sm:inline">
                {isAr ? 'بلمسة فاخرة' : 'Celebration'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/90 max-w-lg font-medium leading-relaxed drop-shadow-sm">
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

            {/* Unified Pill Search Bar with Live Suggestions */}
            <form ref={searchBoxRef} onSubmit={handleSearch} className="pt-1 max-w-md relative z-30">
              <div className="flex items-center gap-2 p-1.5 rounded-full bg-white/95 border border-[#E6D9C3] shadow-lg">
                <Search className="w-4 h-4 text-[#B38E36] ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setHeroSearch(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder={isAr ? 'ابحث عن منداب، مسرح، باقة...' : 'Search mandaps, stages, floral decor, DJ...'}
                  className="flex-1 min-w-0 bg-transparent text-[16px] sm:text-sm text-[#1E1A16] placeholder-[#9B9183] py-1 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs font-bold transition-colors shrink-0"
                >
                  {isAr ? 'بحث' : 'Search'}
                </button>
              </div>

              {searchFocused && heroSearch.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-[#E6D9C3] shadow-2xl overflow-hidden text-[#1E1A16] z-40">
                  {suggestions.length === 0 ? (
                    <button
                      type="submit"
                      className="w-full px-4 py-3 text-left text-xs text-[#5C5346] hover:bg-[#FAF5EC] flex items-center justify-between"
                    >
                      <span>Search Studio for &ldquo;{heroSearch.trim()}&rdquo;</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B38E36]" />
                    </button>
                  ) : (
                    <div className="divide-y divide-[#F3ECE0] max-h-64 overflow-y-auto">
                      {suggestions.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            router.push(s.href);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#FAF5EC] text-left transition-colors"
                        >
                          <img
                            src={s.image}
                            alt={s.title}
                            className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#EDE3D2]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#1E1A16] truncate">{s.title}</p>
                            <p className="text-[10px] text-[#8F6E22] truncate">{s.sub}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#B38E36] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
