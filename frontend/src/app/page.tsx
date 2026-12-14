'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Package,
  Mail,
  Camera,
  Music,
  Flower2,
  Check,
  CalendarCheck,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AiPlannerWizard } from '@/components/AiPlannerWizard';
import { RequirementFormModal } from '@/components/RequirementFormModal';
import { WhatsAppChatbotWidget } from '@/components/WhatsAppChatbotWidget';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { api } from '@/lib/api';
import { DEMO_PACKAGES } from '@/lib/demoData';

export default function HomePage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqInitialData, setRfqInitialData] = useState<any | null>(null);
  const [packages, setPackages] = useState<any[]>(DEMO_PACKAGES.slice(0, 3));

  useEffect(() => {
    api
      .getPackages()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) setPackages(res.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const categories = isAr
    ? [
        { href: '/studio', icon: Layers, title: 'المنداب والمنصات', count: '١٢+ تصميم' },
        { href: '/studio', icon: Flower2, title: 'تنسيقات الزهور', count: '٢٠+ خيار' },
        { href: '/packages', icon: Package, title: 'الباقات الكاملة', count: 'تخصيص فوري' },
        { href: '/packages', icon: Music, title: 'الدي جي والمؤثرات', count: 'إضافات حية' },
        { href: '/invitations', icon: Mail, title: 'دعوات الزفاف', count: 'تأكيد حضور' },
        { href: '/portfolio', icon: Camera, title: 'أعمالنا السابقة', count: 'دبي والإمارات' },
      ]
    : [
        { href: '/studio', icon: Layers, title: 'Mandaps & Stages', count: '12+ Setups' },
        { href: '/studio', icon: Flower2, title: 'Floral & Decor', count: '20+ Designs' },
        { href: '/packages', icon: Package, title: 'Curated Packages', count: 'Custom Bundles' },
        { href: '/packages', icon: Music, title: 'DJ & Special Effects', count: 'Live Add-ons' },
        { href: '/invitations', icon: Mail, title: 'Digital Invitations', count: 'Live RSVP' },
        { href: '/portfolio', icon: Camera, title: 'Portfolio', count: 'Dubai Galas' },
      ];

  const occasions = isAr
    ? [
        {
          title: 'حفلات الزفاف الملكية',
          subtitle: 'قاعات أتلانتس وبولغري وأرماني',
          image: '/reference_assets/hero_mandap_red.jpg',
          href: '/studio',
        },
        {
          title: 'الهالدي والحناء',
          subtitle: 'أجواء خارجية مشمسة وأراجيح حرير',
          image: '/reference_assets/hero_grecian_haldi.jpg',
          href: '/studio',
        },
        {
          title: 'السانغيت والاستقبال',
          subtitle: 'مسارح LED، دي جي ومؤثرات خاصة',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
          href: '/packages',
        },
        {
          title: 'دعوات الزفاف الرقمية',
          subtitle: 'تصميم أرك زجاجي ورابط واتساب',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
          href: '/invitations',
        },
      ]
    : [
        {
          title: 'Royal Weddings',
          subtitle: 'Mandaps & grand ballroom staging',
          image: '/reference_assets/hero_mandap_red.jpg',
          href: '/studio',
        },
        {
          title: 'Haldi & Mehendi',
          subtitle: 'Sunlit courtyards & floral swings',
          image: '/reference_assets/hero_grecian_haldi.jpg',
          href: '/studio',
        },
        {
          title: 'Sangeet & Reception',
          subtitle: 'LED wave stages, DJ & special effects',
          image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
          href: '/packages',
        },
        {
          title: 'Luxury Invitations',
          subtitle: 'Interactive suites & guest RSVPs',
          image: '/reference_assets/luxury_royal_invite_box.jpg',
          href: '/invitations',
        },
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

      {/* 1. Hafla-Style Search & Visual Collage Hero */}
      <HeroSection
        onOpenPlanner={() => setPlannerOpen(true)}
        onExploreStudio={() => router.push('/studio')}
      />

      {/* 2. Browse by Category Strip (Hafla-style 6-tile strip) */}
      <section className="py-12 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B38E36] block">
                {isAr ? 'تصفح حسب الفئة' : 'Browse by Category'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-0.5">
                {isAr ? 'كل خدمات الحفل في مكان واحد' : 'Everything You Need for Your Event'}
              </h2>
            </div>
            <Link
              href="/studio"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#785E1A] hover:text-[#B38E36]"
            >
              <span>{isAr ? 'عرض الكل' : 'View All'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={idx}
                  href={cat.href}
                  className="group p-4 rounded-2xl bg-[#FAF8F5] border border-[#E8E0D2] hover:border-[#B38E36] hover:bg-[#FDF9EE] transition-all text-center flex flex-col items-center gap-2.5 shadow-sm hover:shadow-md"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#E2D4B7] flex items-center justify-center text-[#B38E36] group-hover:bg-[#B38E36] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-xs sm:text-sm text-[#1E1A16]">{cat.title}</p>
                    <p className="text-[10px] text-[#786F62] mt-0.5">{cat.count}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Exclusive Curated Packages (Hafla-style Package Cards -> /packages) */}
      <section className="py-14 bg-[#F6F1E7] border-t border-[#E8E0D2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B38E36] block">
                {isAr ? 'باقات حصرية قابلة للتخصيص' : 'Exclusive Event Packages'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-0.5">
                {isAr ? 'باقات جاهزة مع إضافات الدي جي والمؤثرات' : 'Pre-Styled Bundles with Live Add-ons'}
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E1A16] text-white hover:bg-[#B38E36] text-xs font-bold transition-colors self-start sm:self-auto"
            >
              <span>{isAr ? 'خصص باقتك الآن' : 'Customize & Add to Cart'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <Link
                key={pkg.id}
                href="/packages"
                className="group rounded-3xl bg-white border border-[#E5D7B8] hover:border-[#B38E36] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#EAE3D6]">
                    <img
                      src={pkg.coverImage || '/reference_assets/hero_mandap_red.jpg'}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#785E1A]">
                      {pkg.tag || 'Curated Bundle'}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-lg text-[#1E1A16] group-hover:text-[#8F6E22] transition-colors">
                        {pkg.name}
                      </h3>
                      <span className="text-sm font-bold text-[#B38E36] shrink-0">
                        AED {Number(pkg.priceAed ?? pkg.price ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5346] line-clamp-2">{pkg.blurb}</p>
                    <div className="pt-2 flex items-center gap-2 text-[11px] text-[#785E1A] font-medium">
                      <Check className="w-3.5 h-3.5 text-[#B38E36]" />
                      <span>{(pkg.addOnServices || []).length || 4} optional DJ &amp; SFX add-ons</span>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3 bg-[#FAF8F5] border-t border-[#E8E0D2] flex items-center justify-between text-xs font-bold text-[#785E1A]">
                  <span>{isAr ? 'اختر وأضف للسلة' : 'Customize Package'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Celebrate Every Occasion (Hafla-style 4-card visual row) */}
      <section className="py-14 bg-white border-t border-[#E8E0D2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-9">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B38E36] block">
              {isAr ? 'لكل مناسبة طابعها' : 'Shop by Occasion'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1A16] mt-0.5">
              {isAr ? 'احتفل بكل لحظة بأسلوب فاخر' : 'Celebrate Every Milestone'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {occasions.map((occ, idx) => (
              <Link
                key={idx}
                href={occ.href}
                className="group relative rounded-3xl overflow-hidden h-64 border border-[#E5D7B8] shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={occ.image}
                  alt={occ.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-lg font-bold">{occ.title}</h3>
                  <p className="text-[11px] text-white/85 mt-0.5">{occ.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Plan with Event Banner */}
      <section className="py-12 bg-[#FAF8F5] border-t border-[#E8E0D2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-[#FDF9F0] via-white to-[#FDF9F0] border border-[#DFC89A] shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#F6EED8] border border-[#E2D4B7] items-center justify-center text-[#B38E36] shrink-0">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1E1A16]">
                  {isAr ? 'جاهز لتخطيط مناسبتك؟' : 'Ready to Plan Your Event?'}
                </h3>
                <p className="text-xs text-[#5C5346] mt-0.5">
                  {isAr
                    ? 'احصل على تصور فوري وميزانية تقديرية أو اطلب عرض سعر مخصص.'
                    : 'Launch our instant event planner or request a custom quote from our Dubai atelier.'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                onClick={() => setPlannerOpen(true)}
                className="gold-gradient-btn px-6 py-3 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'خطط لمناسبتك' : 'Plan with Event'}</span>
              </button>
              <button
                onClick={() => handleOpenRfq()}
                className="px-6 py-3 rounded-xl border border-[#D9C69E] bg-white text-[#1E1A16] text-xs font-bold hover:border-[#B38E36] transition-colors"
              >
                {isAr ? 'طلب عرض سعر' : 'Get Quote'}
              </button>
            </div>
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
