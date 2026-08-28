import React, { useState } from 'react';
import { Layers, ShieldCheck, Truck, Check, Smartphone, Key, Sparkles, Droplets, Scissors, Sun, Award } from 'lucide-react';
import { Language } from '../types';
import { PRODUCT_DATA } from '../data/productData';
import { TRANSLATIONS } from '../data/translations';

interface ProductDetailsTabsProps {
  currentLang: Language;
}

export const ProductDetailsTabs: React.FC<ProductDetailsTabsProps> = ({ currentLang }) => {
  const [activeTab, setActiveTab] = useState<'capacity' | 'specs' | 'materials' | 'shipping'>('capacity');
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  const itemsInside = [
    { id: 'phone', name: 'Grand Smartphone (iPhone 16 Pro Max / Galaxy Ultra)', icon: '📱', fit: 'Rentre aisément dans la poche sécurisée' },
    { id: 'wallet', name: 'Grand Portefeuille & Chéquier', icon: '👛', fit: 'Emplacement dédié dans le compartiment central' },
    { id: 'makeup', name: 'Trousse Maquillage & Rouge à lèvres', icon: '💄', fit: 'Espace généreux zippé' },
    { id: 'keys', name: 'Trousseau de Clés Maison & Voiture', icon: '🔑', fit: 'Attache porte-clés intégrée' },
    { id: 'glasses', name: 'Étui Lunettes de Soleil', icon: '🕶️', fit: 'Protection doublée anti-choc' },
    { id: 'perfume', name: 'Flacon de Parfum 50-100ml', icon: '✨', fit: 'Poche latérale droite' }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => setActiveTab('capacity')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            activeTab === 'capacity'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          🎒 {t.tabs.capacity}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('specs')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            activeTab === 'specs'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📐 {t.tabs.specs}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('materials')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            activeTab === 'materials'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          ✨ {t.tabs.materials}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('shipping')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            activeTab === 'shipping'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          🚚 {t.tabs.shipping}
        </button>
      </div>

      {/* Tab 1: Capacity Simulator */}
      {activeTab === 'capacity' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-900">
                {currentLang === 'ar' ? 'تصميم داخلي ذكي يسع لكل مستلزماتك اليومية' : 'Capacité Optimale & Rangement Organisé'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {currentLang === 'ar'
                  ? 'تم تصميم حقيبة الماجوريل لتكون خفيفة الوزن وأنيقة من الخارج، مع اتساع داخلي مدروس يحتوي على 3 مقصورات رئيسية وسحاب أمان داخلي.'
                  : 'Fini les sacs encombrants ou mal organisés. "Le Majorelle" intègre 3 compartiments intérieurs spacieux avec doublure douce en satin et fermetures sécurisées anti-vol.'}
              </p>

              <div className="space-y-2">
                {itemsInside.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <span className="block text-xs font-bold text-slate-900">{item.name}</span>
                      <span className="text-[11px] text-slate-500">{item.fit}</span>
                    </div>
                    <Check className="w-4 h-4 text-emerald-600 ms-auto" />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-square">
              <img
                src="https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1000&q=80"
                alt="Intérieur du sac à main pour femme"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl bg-slate-900/90 backdrop-blur-xs text-white text-xs text-center font-medium">
                Dimensions : 28 cm (L) × 20 cm (H) × 12 cm (P) • Poids léger : 580g
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Specs & Dimensions */}
      {activeTab === 'specs' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Matière principale</span>
              <p className="text-sm font-bold text-slate-900">Cuir Synthétique Grainé Haute Densité (Imperméable)</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Dimensions</span>
              <p className="text-sm font-bold text-slate-900">28 cm (Longueur) × 20 cm (Hauteur) × 12 cm (Largeur)</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Bandoulière</span>
              <p className="text-sm font-bold text-slate-900">Ajustable de 85 cm à 130 cm & Amovible</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Fermetures & Finitions</span>
              <p className="text-sm font-bold text-slate-900">Zips dorés polies haute résistance anti-rayures</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Poids</span>
              <p className="text-sm font-bold text-slate-900">580 grammes (Ultra-léger pour le quotidien)</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold">Entretien</span>
              <p className="text-sm font-bold text-slate-900">Nettoyage facile avec un chiffon humide doux</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Materials & Durability */}
      {activeTab === 'materials' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Droplets className="w-6 h-6 text-blue-600" />
              <h5 className="font-bold text-slate-900 text-sm">100% Résistant à l'Eau</h5>
              <p className="text-xs text-slate-600">
                Protège vos documents, maquillage et téléphone même sous une pluie battante sans tacher le cuir.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Scissors className="w-6 h-6 text-slate-700" />
              <h5 className="font-bold text-slate-900 text-sm">Texture Anti-Rayures</h5>
              <p className="text-xs text-slate-600">
                Le grainage haute densité empêche les marques d'ongles, frottements de clés et décolorations solaires.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Award className="w-6 h-6 text-emerald-600" />
              <h5 className="font-bold text-slate-900 text-sm">Fermetures Renforcées</h5>
              <p className="text-xs text-slate-600">
                Chaque couture est doublée au fil de nylon renforcé pour supporter jusqu'à 8 kg de charge.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Morocco Shipping Matrix */}
      {activeTab === 'shipping' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-600" />
            Livraison Gratuite et Paiement à la Livraison Partout au Maroc (CTM Messagerie / Amana / Livreur Privé)
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3">Région / Villes au Maroc</th>
                  <th className="p-3">Délai Moyen</th>
                  <th className="p-3">Frais de Port</th>
                  <th className="p-3">Mode de Paiement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Casablanca, Rabat, Salé, Mohammedia</td>
                  <td className="p-3 text-emerald-700 font-bold">24 heures (Express)</td>
                  <td className="p-3 text-emerald-700 font-bold">0 DH (Gratuit)</td>
                  <td className="p-3">Paiement au livreur (Cash)</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Marrakech, Tanger, Fès, Meknès, Agadir, Kénitra</td>
                  <td className="p-3 text-emerald-700 font-bold">24 à 48 heures</td>
                  <td className="p-3 text-emerald-700 font-bold">0 DH (Gratuit)</td>
                  <td className="p-3">Paiement au livreur (Cash)</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Oujda, Nador, Tétouan, Safi, El Jadida, Laâyoune</td>
                  <td className="p-3 text-emerald-700 font-bold">48 heures</td>
                  <td className="p-3 text-emerald-700 font-bold">0 DH (Gratuit)</td>
                  <td className="p-3">Paiement au livreur (Cash)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
