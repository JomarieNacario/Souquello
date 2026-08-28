import React from 'react';
import { ShoppingBag, Heart, Phone, MessageCircle, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAudit: () => void;
  cartCount: number;
  onScrollToForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  onOpenAudit,
  cartCount,
  onScrollToForm
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top Urgent Reassurance Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t.topBar}</span>
          </div>

          <div className="flex items-center gap-4 text-slate-300 text-xs">
            <a 
              href="https://wa.me/212661889900?text=Bonjour%20Souqello%2C%20je%20souhaite%20commander%20le%20sac%20Le%20Majorelle" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.supportPhone}</span>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center bg-slate-800 rounded-md p-0.5 border border-slate-700">
              <button
                type="button"
                onClick={() => onLanguageChange('fr')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  currentLang === 'fr' ? 'bg-red-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ar')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  currentLang === 'ar' ? 'bg-red-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  currentLang === 'en' ? 'bg-red-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo & Tag */}
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl font-black tracking-tighter text-slate-900">
              SOUQELLO<span className="text-red-600">.</span>
            </span>
          </a>

          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Boutique</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Nouveautés</span>
            <span className="text-red-600 font-semibold cursor-pointer">Promotions (-35%)</span>
          </div>
        </div>

        {/* Currency badge & Senior Consultant Audit CTA Button */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-xs font-bold text-slate-800 border border-slate-200">
            <span className="w-3.5 h-2.5 bg-red-600 rounded-xs inline-block" />
            MAD
          </div>

          <button
            type="button"
            onClick={onOpenAudit}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-all shadow-xs"
            title="Consulter l'audit stratégique et architectural de 15 ans d'expérience"
          >
            <Award className="w-4 h-4 text-red-600" />
            <span className="hidden sm:inline">Audit Expert 15 Ans</span>
            <span className="sm:hidden">Audit</span>
          </button>

          <button
            type="button"
            onClick={onScrollToForm}
            className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-black uppercase tracking-wide shadow-lg shadow-red-100 hover:shadow-red-200 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden md:inline">Commander (Paiement à la livraison)</span>
            <span className="md:hidden">Commander</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-red-600 text-xs flex items-center justify-center font-black">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
