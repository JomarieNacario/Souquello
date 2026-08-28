import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { MOROCCAN_FAQS } from '../data/productData';
import { TRANSLATIONS } from '../data/translations';

interface FaqSectionProps {
  currentLang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ currentLang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          {t.faqTitle}
        </h3>
      </div>

      <div className="space-y-3">
        {MOROCCAN_FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const question = currentLang === 'ar' ? faq.qAr : faq.qFr;
          const answer = currentLang === 'ar' ? faq.aAr : faq.aFr;

          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all ${
                isOpen ? 'border-slate-900 bg-slate-50/70 shadow-xs' : 'border-slate-200 bg-slate-50/40'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 text-start font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 cursor-pointer"
              >
                <span>{question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-slate-900' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
                  {answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
