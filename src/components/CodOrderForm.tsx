import React, { useState } from 'react';
import { ShoppingBag, MessageCircle, Truck, ShieldCheck, CheckCircle2, AlertCircle, Phone, MapPin, User, FileText, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProductVariant, BundleOffer, CrossSellItem, Language, OrderData } from '../types';
import { MOROCCAN_CITIES, validateMoroccanPhone, formatMoroccanPhone } from '../data/moroccoData';
import { PRODUCT_DATA, CROSS_SELL_ITEMS } from '../data/productData';
import { TRANSLATIONS } from '../data/translations';

interface CodOrderFormProps {
  selectedVariant: ProductVariant;
  selectedBundle: BundleOffer;
  crossSells: CrossSellItem[];
  onToggleCrossSell: (id: string) => void;
  onSubmitOrder: (order: OrderData) => void;
  currentLang: Language;
}

export const CodOrderForm: React.FC<CodOrderFormProps> = ({
  selectedVariant,
  selectedBundle,
  crossSells,
  onToggleCrossSell,
  onSubmitOrder,
  currentLang
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState('casa');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  const selectedCity = MOROCCAN_CITIES.find(c => c.id === cityId) || MOROCCAN_CITIES[0];

  // Calculate Total
  const crossSellTotal = crossSells.filter(c => c.selected).reduce((sum, item) => sum + item.price, 0);
  const finalTotal = selectedBundle.totalPrice + crossSellTotal;

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (phoneError) setPhoneError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!fullName.trim() || fullName.trim().length < 3) {
      setNameError(currentLang === 'ar' ? 'يرجى إدخال الاسم الكامل بشكل صحيح' : 'Veuillez saisir votre nom et prénom');
      hasError = true;
    } else {
      setNameError('');
    }

    if (!validateMoroccanPhone(phone)) {
      setPhoneError(
        currentLang === 'ar' 
          ? 'يرجى إدخال رقم هاتف مغربي صحيح (مثال: 0612345678)' 
          : 'Numéro de téléphone marocain invalide (Ex: 06 12 34 56 78)'
      );
      hasError = true;
    } else {
      setPhoneError('');
    }

    if (hasError) return;

    setIsSubmitting(true);

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D97706', '#10B981', '#1C1917']
    });

    setTimeout(() => {
      const order: OrderData = {
        orderId: `SQ-MA-${Math.floor(100000 + Math.random() * 900000)}`,
        customerName: fullName,
        phone: formatMoroccanPhone(phone),
        city: selectedCity.nameFr,
        address: address || 'Livraison à domicile',
        selectedVariant,
        selectedBundle,
        crossSells: crossSells.filter(c => c.selected).map(c => c.name),
        totalPrice: finalTotal,
        orderDate: new Date().toLocaleDateString('fr-FR'),
        deliveryDate: selectedCity.deliveryHours,
        notes: notes.trim() || undefined
      };

      onSubmitOrder(order);
      setIsSubmitting(false);
    }, 600);
  };

  // WhatsApp 1-Click Order Link generator
  const getWhatsAppLink = () => {
    const bagName = currentLang === 'ar' ? PRODUCT_DATA.nameAr : PRODUCT_DATA.nameFr;
    const colorName = currentLang === 'ar' ? selectedVariant.nameAr : selectedVariant.name;
    const bundleText = currentLang === 'ar' ? selectedBundle.titleAr : selectedBundle.title;
    
    let msg = `Bonjour Souqello Maroc ! Je souhaite commander :\n\n👜 Produit : ${bagName}\n🎨 Couleur : ${colorName}\n📦 Pack : ${bundleText}\n💵 Total : ${finalTotal} DH (Paiement à la livraison)\n`;
    if (fullName) msg += `👤 Nom : ${fullName}\n`;
    if (phone) msg += `📱 Téléphone : ${phone}\n`;
    if (selectedCity) msg += `📍 Ville : ${selectedCity.nameFr}\n`;
    if (address) msg += `🏠 Adresse : ${address}\n`;
    msg += `\nMerci de me confirmer la livraison gratuite 24h-48h !`;

    return `https://wa.me/212661889900?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div id="order-form-section" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Decorative top ribbon */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-red-600" />

      {/* Header */}
      <div className="space-y-1.5 text-center sm:text-start pt-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-extrabold mb-1 border border-slate-200">
          <Truck className="w-3.5 h-3.5 text-red-600" />
          {t.freeDeliveryBadge}
        </div>
        <h3 className="text-2xl font-black text-slate-900">
          {t.fastCodTitle}
        </h3>
        <p className="text-xs text-slate-500">
          {currentLang === 'ar'
            ? 'لا تحتاج إلى بطاقة بنكية. أدخل معلوماتك وادفع نقداً عند استلام وفحص الطرد.'
            : 'Aucune carte bancaire requise. Payez en espèces au livreur après vérification du sac.'}
        </p>
      </div>

      {/* Cross-Sell Accessories Addons */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-red-600" />
          {t.crossSellTitle}
        </span>

        <div className="space-y-2">
          {crossSells.map((item) => (
            <label
              key={item.id}
              className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                item.selected
                  ? 'bg-white border-slate-900 shadow-xs ring-1 ring-slate-900'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => onToggleCrossSell(item.id)}
                  className="w-4 h-4 rounded text-red-600 focus:ring-red-500 border-slate-300 cursor-pointer"
                />
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <span className="block text-xs font-bold text-slate-900">
                    {currentLang === 'ar' ? item.nameAr : item.name}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    Prix spécial promo
                  </span>
                </div>
              </div>

              <div className="text-end shrink-0">
                <span className="text-xs font-extrabold text-slate-900 block">
                  +{item.price} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
                </span>
                <span className="text-[10px] text-slate-400 line-through">
                  {item.originalPrice} DH
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* The Fast Form Fields */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5 uppercase">
            <User className="w-3.5 h-3.5 text-slate-400" />
            {t.fullName} <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t.fullNamePlaceholder}
            className={`w-full px-3.5 py-3 rounded-xl border bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all ${
              nameError ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
            }`}
          />
          {nameError && (
            <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {nameError}
            </p>
          )}
        </div>

        {/* Moroccan Phone Number */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between uppercase">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {t.phone} <span className="text-red-600">*</span>
            </span>
            <span className="text-[11px] text-emerald-700 font-semibold normal-case">
              Pour confirmation et appel du livreur
            </span>
          </label>
          <div className="relative">
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder={t.phonePlaceholder}
              className={`w-full px-3.5 py-3 rounded-xl border bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all ${
                phoneError ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
              }`}
            />
            {phone && validateMoroccanPhone(phone) && (
              <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-3' : 'right-3'} text-emerald-600 flex items-center gap-1 text-xs font-bold`}>
                <CheckCircle2 className="w-4 h-4 fill-emerald-100" />
                <span className="hidden sm:inline">Numéro Valide</span>
              </div>
            )}
          </div>
          {phoneError && (
            <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {phoneError}
            </p>
          )}
        </div>

        {/* City Dropdown with Dynamic Shipping ETA */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between uppercase">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {t.city} <span className="text-red-600">*</span>
            </span>
            <span className="text-[11px] text-slate-600 font-semibold normal-case">
              {selectedCity.deliveryHours}
            </span>
          </label>
          <select
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all cursor-pointer"
          >
            {MOROCCAN_CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameFr} - {c.deliveryHours}
              </option>
            ))}
          </select>
        </div>

        {/* Delivery Address */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5 uppercase">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            {t.address}
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t.addressPlaceholder}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
          />
        </div>

        {/* Order Summary & Final Total */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2.5 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{selectedBundle.title} ({selectedVariant.name})</span>
            <span>{selectedBundle.totalPrice} DH</span>
          </div>
          {crossSells.filter(c => c.selected).map(c => (
            <div key={c.id} className="flex items-center justify-between text-xs text-slate-300">
              <span>+ {c.name}</span>
              <span>+{c.price} DH</span>
            </div>
          ))}
          <div className="flex items-center justify-between text-xs text-emerald-400">
            <span>Frais de livraison partout au Maroc</span>
            <span className="font-bold uppercase tracking-wider">GRATUIT (0 DH)</span>
          </div>
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-200">Total à payer au livreur :</span>
            <span className="text-2xl font-black text-white">
              {finalTotal} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency}
            </span>
          </div>
        </div>

        {/* Primary Red COD Order CTA */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-xl font-black text-lg uppercase tracking-wide transition-all shadow-lg shadow-red-100 hover:shadow-red-200 flex items-center justify-center gap-3 cursor-pointer group"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
              <span>Enregistrement de votre commande...</span>
            </div>
          ) : (
            <>
              <ShoppingBag className="w-6 h-6 stroke-[2.5] group-hover:scale-105 transition-transform" />
              <span>Commander Maintenant ({finalTotal} {currentLang === 'ar' ? PRODUCT_DATA.currencyAr : PRODUCT_DATA.currency})</span>
            </>
          )}
        </button>

        {/* Secondary WhatsApp 1-Click Order Link */}
        <div className="relative text-center my-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <span className="relative px-3 bg-white text-slate-400 text-xs font-medium uppercase tracking-wider">
            Ou commandez en 1 clic
          </span>
        </div>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-sm transition-all cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 fill-current text-green-400" />
          <span>{t.whatsappOrderBtn}</span>
        </a>
      </form>

      {/* Safety Reassurance Footer */}
      <div className="pt-2 text-center text-xs text-slate-500 space-y-1">
        <p className="flex items-center justify-center gap-1.5 font-medium text-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Garantie Sérénité Souqello Maroc : Paiement uniquement après réception et contrôle du colis.
        </p>
      </div>
    </div>
  );
};
