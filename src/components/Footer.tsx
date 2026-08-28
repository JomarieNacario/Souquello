import React from 'react';
import { ShieldCheck, Truck, Phone, MessageCircle, Sparkles, MapPin } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar';

  return (
    <footer className="bg-slate-950 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tighter text-white">
                SOUQELLO<span className="text-red-600">.</span> MAROC
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              La boutique marocaine de référence pour des sacs à main et maroquinerie de haute qualité. Livraison express et paiement à la livraison dans toutes les villes du Royaume.
            </p>
          </div>

          {/* Delivery & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Livraison & Paiement Sécurisé
            </h4>
            <ul className="text-xs space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Livraison 24h/48h partout au Maroc</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Paiement en espèces à la livraison</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Vérification du colis avant paiement</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Échange sous 7 jours sans frais</span>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Service Client & Hotline Maroc
            </h4>
            <ul className="text-xs space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>WhatsApp : +212 661-889900</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Téléphone : 05 22 00 11 22</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Hub Logistique : Bd Zerktouni, Casablanca, Maroc</span>
              </li>
            </ul>
          </div>

          {/* Moroccan Delivery Partners */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Transporteurs Partenaires au Maroc
            </h4>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                CTM Messagerie
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                Amana Express
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                Cathedis
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                Ozone Express
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-center text-xs text-slate-500">
          <p>© 2026 Souqello Maroc. Tous droits réservés. Refonte et architecture optimisée pour le taux de conversion (CRO).</p>
        </div>
      </div>
    </footer>
  );
};
