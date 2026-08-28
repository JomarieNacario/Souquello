import React, { useState } from 'react';
import { Maximize2, ShieldCheck, Play, Sparkles, ChevronLeft, ChevronRight, Eye, CheckCircle2 } from 'lucide-react';
import { ProductImage, ProductVariant, Language } from '../types';

interface ProductGalleryProps {
  images: ProductImage[];
  variants: ProductVariant[];
  selectedVariant: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
  currentLang: Language;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  variants,
  selectedVariant,
  onSelectVariant,
  currentLang
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);

  const currentImage = images[activeImageIndex] || images[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="w-full space-y-4">
      {/* Main Image Container */}
      <div 
        className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 aspect-[4/4.2] sm:aspect-[4/4.5] shadow-sm group cursor-crosshair select-none"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Main Display Image */}
        <img
          src={currentImage.url}
          alt={currentImage.alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-transform duration-300 ${
            isZoomed ? 'opacity-0' : 'opacity-100 scale-100'
          }`}
        />

        {/* High-Res Zoomed View on Hover */}
        {isZoomed && (
          <div
            className="absolute inset-0 w-full h-full bg-no-repeat pointer-events-none transition-opacity duration-150"
            style={{
              backgroundImage: `url(${currentImage.url})`,
              backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
              backgroundSize: '220%'
            }}
          />
        )}

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevImage();
          }}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-sm flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer"
          aria-label="Image précédente"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextImage();
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-sm flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer"
          aria-label="Image suivante"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Floating Value Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          <span className="bg-red-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm">
            -35% Off
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900/90 text-white text-xs font-semibold backdrop-blur-xs shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            Inspection avant paiement autorisée
          </span>
        </div>

        {/* Video Preview Button Overlay */}
        <button
          type="button"
          onClick={() => setIsVideoModalOpen(true)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-sm hover:scale-105 transition-all cursor-pointer border border-slate-200"
        >
          <Play className="w-3.5 h-3.5 fill-current text-red-600" />
          <span>Vidéo Réelle 360°</span>
        </button>

        {/* Caption */}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-xs text-slate-200 text-[11px] px-2.5 py-1 rounded-lg">
          {currentImage.caption}
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveImageIndex(idx)}
            className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all cursor-pointer ${
              activeImageIndex === idx
                ? 'border-slate-900 shadow-sm ring-1 ring-slate-900'
                : 'border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100 bg-slate-100'
            }`}
          >
            <img
              src={img.url}
              alt={img.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Video Modal Demo */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-current" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Aperçu Réel & Finition du Sac "Le Majorelle"
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden flex flex-col items-center justify-center text-white">
                <img
                  src={selectedVariant.image}
                  alt="Aperçu vidéo du sac à main"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 blur-xs"
                />
                <div className="relative z-10 text-center p-4">
                  <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                  <p className="font-bold text-base mb-1">Démonstration Live Client (Maroc)</p>
                  <p className="text-xs text-slate-300">
                    Vidéo envoyée par notre cliente Kenza de Rabat vérifiant la contenance, les 3 fermetures et la résistance de l'anse.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="block font-bold text-slate-900">Cuir Imperméable</span>
                  <span className="text-slate-500 text-[10px]">Résiste à la pluie</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="block font-bold text-slate-900">Fermoirs Dorés</span>
                  <span className="text-slate-500 text-[10px]">Anti-oxydation</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="block font-bold text-slate-900">Poches Multiples</span>
                  <span className="text-slate-500 text-[10px]">Téléphone + Clés</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Fermer la vidéo & Choisir ma couleur
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
