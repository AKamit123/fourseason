'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type LangCode = 'en' | 'ar';

const TRANSLATIONS: Record<LangCode, Record<string, string>> = {
  en: {
    brandSub: 'Luxury Events Atelier',
    navHome: 'Home',
    navStudio: 'Inventory Studio',
    navPackages: 'Packages',
    navInvitations: 'Invitations',
    navPortfolio: 'Portfolio',
    navServices: 'Services',
    planWithAi: 'Plan with Event',
    getQuote: 'Get Quote',
    myPlans: 'My Plans',
    heroBadgeRight: 'Indian Weddings in Dubai',
    heroScript: 'Royal Indian Celebrations, Crafted in Dubai',
    heroTitle1: 'Design your grand Indian wedding with',
    heroTitleGold: 'AI Precision',
    heroDesc:
      'From sunlit beachfront Haldi courtyards and silk Mehendi jhoolas to live-fire Red Naomi mandaps and 7.3m Sangeet wave stages across Dubai’s iconic palaces — preview your exact decor in 4K before committing your budget.',
    ctaPlan: 'Plan My Wedding',
    ctaExplore: 'Explore Inventory',
    trustYears: '27+ Years in Dubai',
    trustGalas: '4,800+ Royal Galas',
    trustInventory: 'In-House Inventory',
    trustFire: 'Live-Fire Approved',
    customizeCeremony: 'Customize This Ceremony in Studio',
    venuesHeading: 'PREFERRED DECOR ATELIER AT DUBAI’S ICONIC VENUES',
    multiDayKicker: 'Multi-Day Celebrations in Dubai',
    multiDayTitle: 'Every Function, Styled to Perfection',
    multiDayDesc:
      'From intimate morning Haldi rituals to 600-guest grand ballroom receptions across Dubai’s premier resorts.',
    planAll4: 'Plan All 4 Functions',
    visualizeSetup: 'Visualize Setup',
    curatedKicker: 'Curated Atelier Preview',
    curatedTitle: 'Signature In-House Inventory',
    curatedDesc:
      'A glimpse of our owned wedding architecture. Explore the full 26+ piece catalog inside the studio.',
    openFullStudio: 'Open Full Inventory Studio',
    customize: 'Customize',
    atelierSuiteTag: 'Private Design Suite · Dubai',
    atelierSuiteTitle: 'The Champagne Atelier Lounge',
    atelierSuiteDesc:
      'Experience custom floral palettes, silk swatches, brass architectural samples, and live 4K AI ballroom previews with our senior wedding directors.',
    bookConsult: 'Book Private Consultation',
    stationeryTag: 'Royal Stationery & Digital RSVP',
    stationeryTitle: 'Gold-Foil Suites & Interactive Invites',
    stationeryDesc:
      'Pair bespoke embossed wedding stationery with instant digital invitations, multi-ceremony itineraries, and live WhatsApp guest RSVP tracking.',
    designInvite: 'Design Your Invitation',
    destPackages: 'Luxury Packages',
    destPackagesDesc: 'Essential, Signature & Royal Luxe bundles',
    destInvitations: 'Digital Invitations',
    destInvitationsDesc: 'Interactive invites with live RSVP',
    destPortfolio: 'Real Celebrations',
    destPortfolioDesc: 'Past Dubai weddings & case studies',
    destServices: 'Turnkey Services',
    destServicesDesc: 'Architecture, lighting & hospitality',
    explore: 'Explore',
  },
  ar: {
    brandSub: 'أتيليه الفعاليات الفاخرة',
    navHome: 'الرئيسية',
    navStudio: 'استوديو الديكور',
    navPackages: 'الباقات',
    navInvitations: 'الدعوات',
    navPortfolio: 'معرض الأعمال',
    navServices: 'الخدمات',
    planWithAi: 'خطط بالذكاء الاصطناعي',
    getQuote: 'طلب عرض سعر',
    myPlans: 'خططي',
    heroBadgeRight: 'حفلات زفاف هندية فاخرة في دبي',
    heroScript: 'احتفالات ملكية هندية، صُممت بإتقان في دبي',
    heroTitle1: 'صمّم حفل زفافك الفاخر بدقة',
    heroTitleGold: 'الذكاء الاصطناعي',
    heroDesc:
      'من ساحات الهالدي الساحلية وأراجيح الحناء الحريرية إلى منصات الزفاف الملكية ومسارح السانغيت المنحنية في أرقى قصور دبي — شاهد تصميمك بدقة 4K قبل اعتماد الميزانية.',
    ctaPlan: 'ابدأ تخطيط زفافك',
    ctaExplore: 'استكشف الديكورات',
    trustYears: 'أكثر من ٢٧ عاماً في دبي',
    trustGalas: '٤,٨٠٠+ حفل ملكي',
    trustInventory: 'مخزون خاص ومباشر',
    trustFire: 'معتمد للفعاليات الحية',
    customizeCeremony: 'خصّص هذا الحفل في الاستوديو',
    venuesHeading: 'الأتيليه المفضل للديكور في أبرز فنادق وقصور دبي',
    multiDayKicker: 'احتفالات متعددة الأيام في دبي',
    multiDayTitle: 'كل حفل بتفاصيله المتكاملة',
    multiDayDesc:
      'من مراسم الصباح الدافئة إلى حفلات الاستقبال الملكية لـ ٦٠٠ ضيف في أرقى منتجعات دبي.',
    planAll4: 'خطط لجميع المراسم',
    visualizeSetup: 'معاينة التصميم',
    curatedKicker: 'معاينة مختارة من الأتيليه',
    curatedTitle: 'مقتنياتنا الحصرية المميزة',
    curatedDesc:
      'لمحة عن تصاميمنا المملوكة بالكامل. استكشف الكتالوج الكامل داخل الاستوديو.',
    openFullStudio: 'افتح استوديو الديكور الكامل',
    customize: 'تخصيص',
    atelierSuiteTag: 'جناح التصميم الخاص · دبي',
    atelierSuiteTitle: 'صالة الشامبين أتيليه',
    atelierSuiteDesc:
      'اختبر تنسيقات الزهور الفاخرة، عينات الحرير والنحاس، ومعاينات القاعات المباشرة بالذكاء الاصطناعي مع مديري حفلات الزفاف.',
    bookConsult: 'احجز استشارة خاصة',
    stationeryTag: 'دعوات ملكية وتأكيد حضور رقمي',
    stationeryTitle: 'مجموعات الذهب المذهب والدعوات التفاعلية',
    stationeryDesc:
      'اجمع بين الدعوات الورقية الفاخرة والدعوات الرقمية التفاعلية مع تتبع ردود الضيوف عبر واتساب.',
    designInvite: 'صمّم دعوتك الآن',
    destPackages: 'الباقات الفاخرة',
    destPackagesDesc: 'باقات أساسية ومميزة وملكية متكاملة',
    destInvitations: 'الدعوات الرقمية',
    destInvitationsDesc: 'دعوات تفاعلية مع تأكيد الحضور',
    destPortfolio: 'حفلات حقيقية',
    destPortfolioDesc: 'أبرز حفلات الزفاف في دبي',
    destServices: 'الخدمات الشاملة',
    destServicesDesc: 'الهندسة والإضاءة والضيافة',
    explore: 'استكشف',
  },
};

interface LanguageContextValue {
  lang: LangCode;
  setLang: (next: LangCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (k) => TRANSLATIONS.en[k] || k,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>('en');

  const setGoogleTranslateCookie = (target: LangCode) => {
    if (typeof document === 'undefined') return;
    if (target === 'ar') {
      document.cookie = 'googtrans=/en/ar; path=/';
      document.cookie = `googtrans=/en/ar; path=/; domain=${window.location.hostname}`;
    } else {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
    }
  };

  const applyGoogleTranslate = (target: LangCode, retries = 12) => {
    if (typeof window === 'undefined') return;
    setGoogleTranslateCookie(target);
    const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
    if (select) {
      if (select.value !== target) {
        select.value = target;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return;
    }
    if (retries > 0) {
      setTimeout(() => applyGoogleTranslate(target, retries - 1), 250);
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('fs_lang') as LangCode | null;
      if (saved === 'en' || saved === 'ar') {
        setLangState(saved);
        document.documentElement.lang = saved;
        document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
        setGoogleTranslateCookie(saved);
      }
    } catch (_) {}

    if (typeof window !== 'undefined' && !document.getElementById('google-translate-script')) {
      (window as any).googleTranslateElementInit = () => {
        const gt = (window as any).google?.translate;
        if (gt?.TranslateElement) {
          new gt.TranslateElement(
            {
              pageLanguage: 'en',
              includedLanguages: 'en,ar',
              autoDisplay: false,
            },
            'google_translate_element'
          );
          const current = (localStorage.getItem('fs_lang') as LangCode | null) || 'en';
          if (current === 'ar') {
            setTimeout(() => applyGoogleTranslate('ar'), 300);
          }
        }
      };

      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const setLang = (next: LangCode) => {
    setLangState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    }
    try {
      localStorage.setItem('fs_lang', next);
    } catch (_) {}
    applyGoogleTranslate(next);
  };

  const t = (key: string) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

