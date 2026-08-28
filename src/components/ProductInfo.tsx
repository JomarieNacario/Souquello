import React from 'react';
import { Star, Check, Sparkles, Clock, Flame, ShieldAlert, Gift, Truck, RefreshCw, Lock, HelpCircle } from 'lucide-react';
import { ProductVariant, BundleOffer, Language } from '../types';
import { PRODUCT_DATA, BUNDLE_OFFERS } from '../data/productData';
import { TRANSLATIONS } from '../data/translations';

interface ProductInfoProps {
  variants: ProductVariant[];
  selectedVariant: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
  selectedBundle: BundleOffer;
  onSelectBundle: (bundle: BundleOffer) => void;
  currentLang: Language;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  variants,
  selectedVariant,
  onSelectVariant,
  selectedBundle,
  onSelectBundle,
  currentLang
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  return (
    <div className="space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Title & Ratings */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span className="text-red-600 font-black">•</span> En Stock (Maroc)
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          {currentLang === 'ar' ? PRODUCT_DATA.nameAr : PRODUCT_DATA.nameFr}
        </h1>

        <p className="text-slate-500 text-sm leading-relaxed">
          Parfait pour les sorties quotidiennes et les occasions spéciales. Un design marocain moderne alliant luxe et praticité.
        </p>

        {/* Rating and Social Proof summary */}
        <div className="flex items-center gap-3 text-sm flex-wrap pt-1">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
            ))}
            <span className="ms-1.5 font-bold text-slate-900">{PRODUCT_DATA.rating}</span>
          </div>
          <span className="text-slate-300">|</span>
          <a href="#reviews" className="text-slate-600 hover:text-slate-900 font-semibold underline underline-offset-4">
            {currentLang === 'ar' ? '428 تقييم حقيقي من المغرب' : '428 avis vérifiés au Maroc'}
          </a>
          <span className="text-slate-300">|</span>
          <span className="text-slate-600 text-xs sm:text-sm font-medium">
            🔥 <strong className="text-slate-900">{PRODUCT_DATA.soldInMorocco}</strong> {t.soldCount}
          </span>
        </div>
      </div>

      {/* Pricing Header */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-baseline gap-4">
          <span className="text-4xl font-black text-slate-900">
            {selectedBundle.totalPrice} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
          </span>
          <span className="text-xl text-slate-400 line-through font-medium">
            {selectedBundle.originalPrice} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
          </span>
          <span className="bg-red-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
            -{Math.round(((selectedBundle.originalPrice - selectedBundle.totalPrice) / selectedBundle.originalPrice) * 100)}% Off
          </span>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-700">
          <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <Sparkles className="w-4 h-4 text-red-600" />
            {t.economy} : <strong>{selectedBundle.originalPrice - selectedBundle.totalPrice} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}</strong>
          </span>
          <span className="text-slate-600 font-medium">
            {t.freeDeliveryBadge}
          </span>
        </div>

        {/* Live Urgency Scarcity Bar */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-red-600 font-bold">
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-current" />
              {currentLang === 'ar' 
                ? `طلب مرتفع: متبقي فقط ${PRODUCT_DATA.stockLeft} قطع بالسعر المخفض` 
                : `Forte demande : Plus que ${PRODUCT_DATA.stockLeft} pièces en stock`}
            </span>
            <span className="text-slate-500">85% Réservé</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="w-[85%] h-full bg-red-600 rounded-full" />
          </div>
        </div>
      </div>

      {/* Step 1: Color Selection with Swatches */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Couleur: <span className="text-slate-900 font-extrabold">{currentLang === 'ar' ? selectedVariant.nameAr : selectedVariant.name}</span>
          </label>
          <span className="text-xs text-emerald-700 font-semibold">
            {t.inStockIn}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {variants.map((v) => {
            const isSelected = selectedVariant.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => onSelectVariant(v)}
                className={`relative p-2.5 rounded-xl border-2 text-start transition-all flex items-center gap-2.5 cursor-pointer ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50 shadow-xs ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full border border-slate-300 shadow-inner shrink-0 ${
                    isSelected ? 'ring-2 ring-slate-900 ring-offset-2' : ''
                  }`}
                  style={{ backgroundColor: v.colorCode }}
                />
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-slate-900 truncate">
                    {currentLang === 'ar' ? v.nameAr : v.name.split(' ')[0]}
                  </span>
                  <span className="block text-[10px] text-slate-500">
                    {v.stockCount} restants
                  </span>
                </div>
                {isSelected && (
                  <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Bundle & Quantity Selection */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          {t.selectOffer}
        </label>

        <div className="space-y-2.5">
          {BUNDLE_OFFERS.map((bundle) => {
            const isSelected = selectedBundle.id === bundle.id;
            return (
              <div
                key={bundle.id}
                onClick={() => onSelectBundle(bundle)}
                className={`relative p-3.5 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/50 shadow-sm ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                {bundle.badge && (
                  <span className={`absolute -top-3 ${isRtl ? 'left-4' : 'right-4'} px-3 py-0.5 rounded-full text-[11px] font-extrabold tracking-wide uppercase shadow-xs ${
                    bundle.isPopular
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-900 text-white'
                  }`}>
                    {currentLang === 'ar' ? (bundle.badgeAr || bundle.badge) : bundle.badge}
                  </span>
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-slate-900 bg-slate-900' : 'border-slate-300 bg-white'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {currentLang === 'ar' ? bundle.titleAr : bundle.title}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {currentLang === 'ar' ? bundle.subtitleAr : bundle.subtitle}
                      </p>
                      {bundle.gift && (
                        <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                          <Gift className="w-3.5 h-3.5 text-emerald-600" />
                          {currentLang === 'ar' ? bundle.giftAr : bundle.gift}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-end shrink-0">
                    <div className="text-base sm:text-lg font-black text-slate-900">
                      {bundle.totalPrice} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
                    </div>
                    {bundle.quantity > 1 && (
                      <span className="block text-[11px] text-slate-500">
                        ({bundle.pricePerUnit} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency} / sac)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 Moroccan Core Reassurance Points */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
          <div className="w-8 h-8 bg-white rounded-full shadow-xs flex items-center justify-center text-green-600 shrink-0">
            <Check className="w-4 h-4 stroke-[3]" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase leading-tight block text-slate-900">PAIEMENT À LA LIVRAISON</span>
            <span className="text-[10px] text-slate-500">100% sans risque</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
          <div className="w-8 h-8 bg-white rounded-full shadow-xs flex items-center justify-center text-blue-600 shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase leading-tight block text-slate-900">LIVRAISON 24/48H GRATUITE</span>
            <span className="text-[10px] text-slate-500">Partout au Maroc</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
          <div className="w-8 h-8 bg-white rounded-full shadow-xs flex items-center justify-center text-emerald-600 shrink-0">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase leading-tight block text-slate-900">INSPECTION AUTORISÉE</span>
            <span className="text-[10px] text-slate-500">Ouvrez avant de payer</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
          <div className="w-8 h-8 bg-white rounded-full shadow-xs flex items-center justify-center text-purple-600 shrink-0">
            <RefreshCw className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase leading-tight block text-slate-900">ÉCHANGE 7 JOURS</span>
            <span className="text-[10px] text-slate-500">Sans aucun frais</span>
          </div>
        </div>
      </div>
    </div>
  );
};
