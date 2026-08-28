import React from 'react';
import { CheckCircle2, MessageCircle, Truck, Package, Calendar, Phone, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { OrderData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface OrderSuccessModalProps {
  order: OrderData | null;
  onClose: () => void;
  currentLang: Language;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onClose, currentLang }) => {
  if (!order) return null;
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  const waMsg = encodeURIComponent(
    `Bonjour Souqello Maroc ! Je viens de passer la commande #${order.orderId} pour le sac ${order.selectedVariant.name} (${order.totalPrice} DH). Merci de me confirmer la livraison !`
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Success Icon */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            {t.orderSuccessTitle}
          </h2>
          <p className="text-xs text-slate-600">
            {t.orderSuccessSubtitle}
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="font-bold text-slate-500">{t.trackingCode}</span>
            <span className="font-mono font-extrabold text-slate-900 bg-slate-200/80 px-2.5 py-0.5 rounded-md">
              {order.orderId}
            </span>
          </div>

          <div className="space-y-2 text-slate-700">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-500">
                <Package className="w-3.5 h-3.5" />
                Article commandé :
              </span>
              <span className="font-bold text-slate-900">
                {order.selectedBundle.title} - {order.selectedVariant.name}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-500">
                <MapPin className="w-3.5 h-3.5" />
                Ville & Adresse :
              </span>
              <span className="font-bold text-slate-900 text-end">
                {order.city} ({order.address})
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-500">
                <Truck className="w-3.5 h-3.5" />
                Délai estimé :
              </span>
              <span className="font-bold text-emerald-700">
                {order.deliveryDate}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-sm">
              <span className="font-bold text-slate-900">Total à payer au livreur :</span>
              <span className="font-black text-red-600 text-lg">
                {order.totalPrice} DH (Paiement Cash)
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <a
            href={`https://wa.me/212661889900?text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Confirmer instantanément sur WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            {t.backToStore}
          </button>
        </div>
      </div>
    </div>
  );
};
