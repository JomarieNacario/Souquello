/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductGallery } from './components/ProductGallery';
import { ProductInfo } from './components/ProductInfo';
import { CodOrderForm } from './components/CodOrderForm';
import { ProductDetailsTabs } from './components/ProductDetailsTabs';
import { CustomerReviews } from './components/CustomerReviews';
import { FaqSection } from './components/FaqSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { SeniorAuditDrawer } from './components/SeniorAuditDrawer';
import { LivePurchaseNotification } from './components/LivePurchaseNotification';
import { Footer } from './components/Footer';

import {
  PRODUCT_DATA,
  PRODUCT_VARIANTS,
  PRODUCT_IMAGES,
  BUNDLE_OFFERS,
  CROSS_SELL_ITEMS
} from './data/productData';
import { Language, ProductVariant, BundleOffer, CrossSellItem, OrderData } from './types';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('fr');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(PRODUCT_VARIANTS[0]);
  const [selectedBundle, setSelectedBundle] = useState<BundleOffer>(BUNDLE_OFFERS[0]);
  const [crossSells, setCrossSells] = useState<CrossSellItem[]>(CROSS_SELL_ITEMS);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);
  const [completedOrder, setCompletedOrder] = useState<OrderData | null>(null);

  // Update HTML document direction and lang on switch
  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  }, [currentLang]);

  const handleToggleCrossSell = (id: string) => {
    setCrossSells((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleScrollToForm = () => {
    const el = document.getElementById('order-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOrderSubmitted = (order: OrderData) => {
    setCompletedOrder(order);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Top Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onOpenAudit={() => setIsAuditOpen(true)}
        cartCount={selectedBundle.quantity}
        onScrollToForm={handleScrollToForm}
      />

      {/* Main Product Hero Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-14">
        {/* Top Floating Consultant Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-base shrink-0">
              ★
            </span>
            <div className="text-xs">
              <span className="font-extrabold text-slate-900 block sm:inline">
                Redesign E-Commerce Senior (Marché Marocain) :
              </span>{' '}
              <span className="text-slate-500">
                Optimisé pour le paiement à la livraison (COD), WhatsApp et conversion mobile.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsAuditOpen(true)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs whitespace-nowrap shadow-xs transition-colors shrink-0"
          >
            Lire l'audit complet (15 ans d'expérience) →
          </button>
        </div>

        {/* 2-Column Hero Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Product Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery
              images={PRODUCT_IMAGES}
              variants={PRODUCT_VARIANTS}
              selectedVariant={selectedVariant}
              onSelectVariant={setSelectedVariant}
              currentLang={currentLang}
            />
          </div>

          {/* Right Column: Product Info & 1-Click Moroccan COD Form */}
          <div className="lg:col-span-6 space-y-8">
            <ProductInfo
              variants={PRODUCT_VARIANTS}
              selectedVariant={selectedVariant}
              onSelectVariant={setSelectedVariant}
              selectedBundle={selectedBundle}
              onSelectBundle={setSelectedBundle}
              currentLang={currentLang}
            />

            <CodOrderForm
              selectedVariant={selectedVariant}
              selectedBundle={selectedBundle}
              crossSells={crossSells}
              onToggleCrossSell={handleToggleCrossSell}
              onSubmitOrder={handleOrderSubmitted}
              currentLang={currentLang}
            />
          </div>
        </div>

        {/* Detailed Tabs & Visual Simulator */}
        <ProductDetailsTabs currentLang={currentLang} />

        {/* Customer Reviews Section */}
        <CustomerReviews currentLang={currentLang} />

        {/* Moroccan FAQ Accordion */}
        <FaqSection currentLang={currentLang} />
      </main>

      {/* Footer */}
      <Footer currentLang={currentLang} />

      {/* Sticky Mobile Buy Bar for >85% Moroccan Mobile Traffic */}
      <StickyMobileBar
        selectedVariant={selectedVariant}
        selectedBundle={selectedBundle}
        onScrollToForm={handleScrollToForm}
        currentLang={currentLang}
      />

      {/* Live Moroccan Social Proof Ticker */}
      <LivePurchaseNotification currentLang={currentLang} />

      {/* Order Confirmation Modal */}
      <OrderSuccessModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
        currentLang={currentLang}
      />

      {/* Senior E-Commerce Architect Audit Drawer */}
      <SeniorAuditDrawer
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
      />
    </div>
  );
}
