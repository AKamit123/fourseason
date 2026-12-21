'use client';

import React, { useEffect, useState } from 'react';
import { Check, Sparkles, ArrowRight, Star, ShoppingBag, Trash2, Zap, Tag, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { api } from '@/lib/api';
import { DEMO_PACKAGES } from '@/lib/demoData';

interface AddOnService {
  id: string;
  name: string;
  priceAed: number;
}

interface CartEntry {
  id: string;
  packageId: string;
  packageName: string;
  packageImage?: string;
  basePriceAed: number;
  selectedAddOns: AddOnService[];
  totalPriceAed: number;
}

interface PackagesSectionProps {
  onSelectPackage: (pkg: any) => void;
  onOpenRfq: (pkgName?: string) => void;
}

const CART_STORAGE_KEY = 'fs_package_cart';
const SESSION_KEY = 'fs_cart_session_id';

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onOpenRfq }) => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [packages, setPackages] = useState<any[]>(DEMO_PACKAGES);
  const [selectedAddOnsMap, setSelectedAddOnsMap] = useState<Record<string, string[]>>({});
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountType: string; discountValue: number } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkingPromo, setCheckingPromo] = useState(false);

  const getOrCreateSessionId = () => {
    if (typeof window === 'undefined') return 'guest-session';
    let sid = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = 'sess-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      sessionStorage.setItem(SESSION_KEY, sid);
      localStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  };

  useEffect(() => {
    // Load packages from API (DB / Vercel fallback)
    api
      .getPackages()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) setPackages(res);
      })
      .catch(() => setPackages(DEMO_PACKAGES));

    // Check login & load cart from session/localStorage + DB if logged in
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('fs_auth_token');
      const loggedIn = Boolean(token);
      setIsLoggedIn(loggedIn);

      try {
        const localRaw = sessionStorage.getItem(CART_STORAGE_KEY) || localStorage.getItem(CART_STORAGE_KEY);
        if (localRaw) {
          const parsed = JSON.parse(localRaw);
          if (Array.isArray(parsed)) setCart(parsed);
        }
      } catch {}

      if (loggedIn) {
        const sid = getOrCreateSessionId();
        api
          .getCart(sid)
          .then((dbCart) => {
            if (Array.isArray(dbCart) && dbCart.length > 0) {
              setCart(dbCart);
              sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(dbCart));
              localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(dbCart));
            }
          })
          .catch(() => {});
      }
    }
  }, []);

  const persistCartLocal = (nextCart: CartEntry[]) => {
    setCart(nextCart);
    if (typeof window !== 'undefined') {
      const json = JSON.stringify(nextCart);
      sessionStorage.setItem(CART_STORAGE_KEY, json);
      localStorage.setItem(CART_STORAGE_KEY, json);
      window.dispatchEvent(new Event('fs-cart-updated'));
    }
  };

  const toggleAddOn = (pkgId: string, addOnId: string) => {
    setSelectedAddOnsMap((prev) => {
      const current = prev[pkgId] || [];
      const next = current.includes(addOnId)
        ? current.filter((id) => id !== addOnId)
        : [...current, addOnId];
      return { ...prev, [pkgId]: next };
    });
  };

  const getPkgSelectedAddOns = (pkg: any): AddOnService[] => {
    const selectedIds = selectedAddOnsMap[pkg.id] || [];
    const list: AddOnService[] = Array.isArray(pkg.addOnServices) ? pkg.addOnServices : [];
    return list.filter((a) => selectedIds.includes(a.id));
  };

  const getPkgFinalPrice = (pkg: any): number => {
    const base = Number(pkg.priceAed ?? pkg.price ?? 0);
    const addOnsSum = getPkgSelectedAddOns(pkg).reduce((sum, a) => sum + Number(a.priceAed || 0), 0);
    return base + addOnsSum;
  };

  const applyPromoToAmount = (amount: number): number => {
    if (!appliedPromo) return amount;
    const disc =
      appliedPromo.discountType === 'FLAT'
        ? Number(appliedPromo.discountValue)
        : Math.round((amount * Number(appliedPromo.discountValue)) / 100);
    return Math.max(0, amount - Math.min(amount, Math.max(0, disc)));
  };

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    setCheckingPromo(true);
    setPromoError(null);
    try {
      const res = await api.validatePromoCode(code, 100000);
      if (res?.valid) {
        setAppliedPromo({
          code: res.code,
          discountType: res.discountType,
          discountValue: Number(res.discountValue),
        });
      } else {
        setAppliedPromo(null);
        setPromoError(res?.message || 'Invalid or expired promo code');
      }
    } catch {
      setPromoError('Could not validate promo code');
    } finally {
      setCheckingPromo(false);
    }
  };

  const handleAddToCart = async (pkg: any) => {
    const chosenAddOns = getPkgSelectedAddOns(pkg);
    const basePrice = Number(pkg.priceAed ?? pkg.price ?? 0);
    const totalPrice = getPkgFinalPrice(pkg);
    const sid = getOrCreateSessionId();

    const newEntry: CartEntry = {
      id: 'cart-' + Date.now(),
      packageId: pkg.id,
      packageName: pkg.name,
      packageImage: pkg.coverImage || '/reference_assets/hero_mandap_red.jpg',
      basePriceAed: basePrice,
      selectedAddOns: chosenAddOns,
      totalPriceAed: totalPrice,
    };

    if (isLoggedIn) {
      try {
        const saved = await api.addToCart({ ...newEntry, sessionId: sid });
        if (saved?.id) newEntry.id = saved.id;
      } catch {}
    }

    const nextCart = [...cart, newEntry];
    persistCartLocal(nextCart);
    setAddedFeedback(pkg.id);
    setTimeout(() => setAddedFeedback(null), 1800);
  };

  const handleRemoveCartItem = async (id: string) => {
    const nextCart = cart.filter((c) => c.id !== id);
    persistCartLocal(nextCart);
    if (isLoggedIn) {
      api.removeFromCart(id).catch(() => {});
    }
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + Number(item.totalPriceAed || 0), 0);
  const cartTotal = applyPromoToAmount(cartSubtotal);
  const cartDiscount = Math.max(0, cartSubtotal - cartTotal);

  const handleCheckoutQuote = () => {
    if (cart.length === 0) return;
    const summary = cart
      .map((c) => {
        const addOnNames = c.selectedAddOns?.length
          ? ` + Add-ons: ${c.selectedAddOns.map((a) => a.name).join(', ')}`
          : '';
        return `${c.packageName}${addOnNames} (AED ${Number(c.totalPriceAed).toLocaleString()})`;
      })
      .join(' | ');
    const promoNote = appliedPromo ? ` | Promo Applied: ${appliedPromo.code} (-AED ${cartDiscount.toLocaleString()})` : '';
    onOpenRfq(`${summary}${promoNote} — Final Total: AED ${cartTotal.toLocaleString()}`);
  };

  return (
    <section id="packages" className="py-20 bg-[#FAF8F5] relative border-t border-[#E8E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6EED8] border border-[#E2D4B7] text-[#785E1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B38E36]" />
            {isAr ? 'باقات الأتيليه المختارة' : 'Curated Atelier Packages'}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1A16]">
            {isAr ? 'باقات فاخرة جاهزة للتخصيص' : 'Pre-Curated Luxury Bundles'}
          </h2>
          <p className="text-sm text-[#474036] font-normal mt-3 leading-relaxed">
            {isAr
              ? 'اختر الباقة وأضف خدمات مثل الدي جي والمؤثرات الخاصة، ثم أضفها للسلة.'
              : 'Choose a package, customize with DJ, Special Effects & Photography add-ons, and add directly to your cart.'}
          </p>

          {/* Promo Code Bar */}
          <div className="mt-6 max-w-md mx-auto">
            <div className="flex items-center gap-2 bg-white border border-[#E2D4B7] rounded-2xl p-1.5 shadow-sm">
              <Tag className="w-4 h-4 text-[#B38E36] ml-2 shrink-0" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                placeholder="Have a promo code? (e.g. ROYAL10)"
                className="flex-1 bg-transparent text-xs px-2 py-1.5 text-[#1E1A16] placeholder-[#8C8375] focus:outline-none uppercase"
              />
              {appliedPromo ? (
                <button
                  onClick={() => {
                    setAppliedPromo(null);
                    setPromoInput('');
                    setPromoError(null);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 text-xs font-bold flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Remove
                </button>
              ) : (
                <button
                  onClick={handleApplyPromo}
                  disabled={checkingPromo}
                  className="px-4 py-1.5 rounded-xl bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs font-bold transition-colors"
                >
                  {checkingPromo ? 'Checking...' : 'Apply'}
                </button>
              )}
            </div>
            {appliedPromo && (
              <p className="text-[11px] text-emerald-700 font-semibold mt-1.5">
                Promo <strong>{appliedPromo.code}</strong> applied —{' '}
                {appliedPromo.discountType === 'FLAT'
                  ? `AED ${appliedPromo.discountValue.toLocaleString()} OFF`
                  : `${appliedPromo.discountValue}% OFF`}{' '}
                reflected on all package prices!
              </p>
            )}
            {promoError && <p className="text-[11px] text-red-600 font-semibold mt-1.5">{promoError}</p>}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const basePrice = Number(pkg.priceAed ?? pkg.price ?? 0);
            const finalPrice = getPkgFinalPrice(pkg);
            const discountedPrice = applyPromoToAmount(finalPrice);
            const selectedAddOns = getPkgSelectedAddOns(pkg);
            const addOns: AddOnService[] = Array.isArray(pkg.addOnServices) ? pkg.addOnServices : [];
            const included: string[] = Array.isArray(pkg.includedItems)
              ? pkg.includedItems
              : Array.isArray(pkg.items)
              ? pkg.items
              : [];

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                  pkg.isPopular || pkg.star
                    ? 'border-2 border-[#B38E36] bg-[#FDFAF4] shadow-2xl'
                    : 'bg-white border border-[#E8E0D2] shadow-md hover:shadow-xl hover:border-[#B38E36]/40'
                }`}
              >
                {(pkg.isPopular || pkg.star) && (
                  <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38E36] text-white text-[11px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    {isAr ? 'الأكثر طلباً' : 'Popular'}
                  </div>
                )}

                <div>
                  {/* Package Photo */}
                  <div className="relative h-52 bg-[#EAE3D6] overflow-hidden">
                    <img
                      src={pkg.coverImage || '/reference_assets/hero_mandap_red.jpg'}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold uppercase tracking-wider text-[#785E1A]">
                      {pkg.tag || 'Curated Package'}
                    </span>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Title & Live Price */}
                    <div className="pb-4 border-b border-[#E8E0D2]">
                      <h3 className="font-serif text-2xl font-bold text-[#1E1A16]">{pkg.name}</h3>
                      {pkg.blurb && <p className="text-xs text-[#5C5346] mt-1.5 leading-relaxed">{pkg.blurb}</p>}

                      <div className="mt-4 flex items-baseline justify-between gap-2">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#785E1A] font-bold block">
                            {appliedPromo
                              ? `Discounted Price (${appliedPromo.code})`
                              : selectedAddOns.length > 0
                              ? 'Final Package Total'
                              : 'Base Package Price'}
                          </span>
                          <div className="flex items-baseline gap-2">
                            {appliedPromo && (
                              <span className="text-sm text-[#8C8375] line-through font-serif">
                                AED {finalPrice.toLocaleString()}
                              </span>
                            )}
                            <span className="text-2xl font-bold text-[#B38E36] font-serif">
                              AED {discountedPrice.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        {(pkg.savingsText || pkg.savings) && (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            {pkg.savingsText || pkg.savings}
                          </span>
                        )}
                      </div>
                      {selectedAddOns.length > 0 && (
                        <p className="text-[11px] text-[#5C5346] mt-1">
                          Base AED {basePrice.toLocaleString()} + {selectedAddOns.length} add-on
                          {selectedAddOns.length > 1 ? 's' : ''} (+AED {(finalPrice - basePrice).toLocaleString()})
                        </p>
                      )}
                    </div>

                    {/* Included Items */}
                    {included.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#785E1A]">
                          Included in Package
                        </p>
                        <ul className="space-y-1.5">
                          {included.slice(0, 6).map((item: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-[#474036]">
                              <Check className="w-3.5 h-3.5 text-[#B38E36] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Optional Add-on Services (DJ, Special Effects, etc.) */}
                    {addOns.length > 0 && (
                      <div className="pt-3 border-t border-[#E8E0D2] space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#785E1A] flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#B38E36]" />
                          Customize: Add Services &amp; Special Effects
                        </p>
                        <div className="space-y-1.5">
                          {addOns.map((addon) => {
                            const checked = (selectedAddOnsMap[pkg.id] || []).includes(addon.id);
                            return (
                              <label
                                key={addon.id}
                                onClick={() => toggleAddOn(pkg.id, addon.id)}
                                className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer text-xs transition-all ${
                                  checked
                                    ? 'bg-[#FAF3E0] border-[#B38E36] text-[#1E1A16] font-semibold'
                                    : 'bg-[#FAF8F5] border-[#E8E0D2] text-[#474036] hover:border-[#B38E36]/50'
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                      checked ? 'bg-[#B38E36] border-[#B38E36] text-white' : 'bg-white border-[#C9BFA9]'
                                    }`}
                                  >
                                    {checked && <Check className="w-3 h-3" />}
                                  </span>
                                  <span className="truncate">{addon.name}</span>
                                </span>
                                <span className="text-[#8F6E22] font-bold shrink-0">
                                  +AED {Number(addon.priceAed).toLocaleString()}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Add to Cart Footer */}
                <div className="px-6 pb-6 pt-2 flex gap-2">
                  <button
                    onClick={() => handleAddToCart(pkg)}
                    className="flex-1 py-3.5 px-4 rounded-xl bg-[#1E1A16] hover:bg-[#B38E36] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {addedFeedback === pkg.id
                        ? 'Added to Cart!'
                        : `Add to Cart · AED ${discountedPrice.toLocaleString()}`}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Saved Cart Summary Bar */}
        {cart.length > 0 && (
          <div className="mt-12 rounded-3xl bg-white border-2 border-[#B38E36] p-6 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8E0D2]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F6EED8] text-[#B38E36] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1E1A16]">
                    Your Package Cart ({cart.length})
                  </h3>
                  <p className="text-xs text-[#5C5346]">
                    {isLoggedIn
                      ? 'Synced to your logged-in account database & active session.'
                      : 'Saved in your browser session (log in anytime to sync to your account).'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#785E1A] font-bold block">
                    {appliedPromo ? `Discounted Total (${appliedPromo.code})` : 'Cart Total'}
                  </span>
                  <div className="flex items-baseline justify-end gap-2">
                    {appliedPromo && (
                      <span className="text-sm text-[#8C8375] line-through font-serif">
                        AED {cartSubtotal.toLocaleString()}
                      </span>
                    )}
                    <span className="font-serif text-2xl font-bold text-[#B38E36]">
                      AED {cartTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCheckoutQuote}
                  className="gold-gradient-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-md"
                >
                  <span>Proceed to Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {cart.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#E8E0D2]"
                >
                  <img
                    src={entry.packageImage || '/reference_assets/hero_mandap_red.jpg'}
                    alt={entry.packageName}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#E2D4B7]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#1E1A16] truncate">{entry.packageName}</p>
                    <p className="text-[11px] text-[#5C5346] truncate">
                      {entry.selectedAddOns?.length
                        ? `Add-ons: ${entry.selectedAddOns.map((a) => a.name).join(', ')}`
                        : 'Base package only'}
                    </p>
                    <p className="text-xs font-bold text-[#8F6E22] mt-0.5">
                      AED {Number(entry.totalPriceAed).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveCartItem(entry.id)}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                    title="Remove from cart"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
