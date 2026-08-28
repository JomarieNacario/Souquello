import React from 'react';
import { ShoppingBag, Truck } from 'lucide-react';
import { ProductVariant, BundleOffer, Language } from '../types';
import { PRODUCT_DATA } from '../data/productData';

interface StickyMobileBarProps {
  selectedVariant: ProductVariant;
  selectedBundle: BundleOffer;
  onScrollToForm: () => void;
  currentLang: Language;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  selectedVariant,
  selectedBundle,
  onScrollToForm,
  currentLang
}) => {
  const isRtl = currentLang === 'ar';

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-lg safe-bottom" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={selectedVariant.image}
            alt={selectedVariant.name}
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">
              {currentLang === 'ar' ? selectedVariant.nameAr : selectedVariant.name.split(' ')[0]}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-black text-slate-900">
                {selectedBundle.totalPrice} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">
                Livraison Gratuite
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onScrollToForm}
          className="relative py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-red-500/25 flex items-center gap-2 shrink-0 cursor-pointer active:scale-95 transition-all animate-pulse duration-1000"
        >
          <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
          <span>{currentLang === 'ar' ? 'اطلب الآن (الدفع عند الاستلام)' : 'Acheter (COD)'}</span>
        </button>
      </div>
    </div>
  );
};
