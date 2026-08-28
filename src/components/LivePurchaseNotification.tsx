import React, { useState, useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { LIVE_MOROCCAN_PURCHASES } from '../data/moroccoData';
import { Language } from '../types';

interface LivePurchaseNotificationProps {
  currentLang: Language;
}

export const LivePurchaseNotification: React.FC<LivePurchaseNotificationProps> = ({ currentLang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    // Show after 3s
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Rotate every 12s
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % LIVE_MOROCCAN_PURCHASES.length);
        setIsVisible(true);
      }, 600);
    }, 12000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isDismissed]);

  if (isDismissed || !isVisible) return null;

  const currentPurchase = LIVE_MOROCCAN_PURCHASES[currentIndex];
  const isRtl = currentLang === 'ar';

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 ${isRtl ? 'right-4 sm:right-6' : 'left-4 sm:left-6'} z-30 max-w-xs sm:max-w-sm bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-slate-200 flex items-center gap-3 animate-in slide-in-from-bottom duration-300`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
        <ShoppingBag className="w-5 h-5" />
      </div>

      <div className="min-w-0 flex-1 text-xs">
        <p className="font-bold text-slate-900 truncate">
          {currentPurchase.name} ({currentPurchase.city})
        </p>
        <p className="text-slate-600 text-[11px]">
          A commandé le sac en <span className="font-semibold text-slate-900">{currentPurchase.bagColor}</span>
        </p>
        <span className="text-[10px] text-emerald-700 font-bold">
          ✓ {currentPurchase.timeAgo} • Paiement à la livraison
        </span>
      </div>

      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
        aria-label="Fermer la notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
