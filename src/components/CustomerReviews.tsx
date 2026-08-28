import React, { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp, Camera, MessageSquare, Filter, ShieldCheck } from 'lucide-react';
import { CustomerReview, Language } from '../types';
import { CUSTOMER_REVIEWS, PRODUCT_DATA } from '../data/productData';
import { TRANSLATIONS } from '../data/translations';

interface CustomerReviewsProps {
  currentLang: Language;
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ currentLang }) => {
  const [reviews, setReviews] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);
  const [filterWithPhotosOnly, setFilterWithPhotosOnly] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New review form
  const [newAuthor, setNewAuthor] = useState('');
  const [newCity, setNewCity] = useState('Casablanca');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newColor, setNewColor] = useState('Noir Ébène');

  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'ar';

  const filteredReviews = filterWithPhotosOnly
    ? reviews.filter(r => r.images && r.images.length > 0)
    : reviews;

  const handleHelpful = (id: string) => {
    setReviews(prev =>
      prev.map(r => r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r)
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      city: newCity,
      rating: newRating,
      date: "Aujourd'hui",
      verifiedPurchase: true,
      comment: newComment,
      colorPurchased: newColor,
      helpfulCount: 1
    };

    setReviews([newRev, ...reviews]);
    setIsModalOpen(false);
    setNewAuthor('');
    setNewComment('');
  };

  return (
    <section id="reviews" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header & Rating Breakdown */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <span className="text-4xl sm:text-5xl font-black text-slate-900">
              {PRODUCT_DATA.rating}
            </span>
            <div className="flex items-center justify-center text-amber-400 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs text-slate-500 block mt-1">
              {PRODUCT_DATA.reviewsCount} avis vérifiés
            </span>
          </div>

          <div className="h-16 w-px bg-slate-200 hidden sm:block" />

          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-8 text-slate-600">5 ★</span>
              <div className="w-32 sm:w-44 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-amber-400 rounded-full" />
              </div>
              <span className="text-slate-500">94%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 text-slate-600">4 ★</span>
              <div className="w-32 sm:w-44 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[6%] h-full bg-amber-400 rounded-full" />
              </div>
              <span className="text-slate-500">6%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 text-slate-600">3 ★</span>
              <div className="w-32 sm:w-44 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[0%] h-full bg-amber-400 rounded-full" />
              </div>
              <span className="text-slate-500">0%</span>
            </div>
          </div>
        </div>

        {/* Actions & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFilterWithPhotosOnly(!filterWithPhotosOnly)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border cursor-pointer ${
              filterWithPhotosOnly
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Avec photos de clientes ({CUSTOMER_REVIEWS.filter(r => r.images).length})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.writeReview}</span>
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6 divide-y divide-slate-100">
        {filteredReviews.map((rev) => (
          <div key={rev.id} className="pt-6 first:pt-0 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Achat Vérifié au Maroc
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span>📍 {rev.city}</span>
                  <span>•</span>
                  <span>{rev.date}</span>
                  <span>•</span>
                  <span className="text-slate-700 font-semibold">Couleur : {rev.colorPurchased}</span>
                </div>
              </div>

              <div className="flex text-amber-400">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {currentLang === 'ar' && rev.commentAr ? rev.commentAr : rev.comment}
            </p>

            {/* Review Photos */}
            {rev.images && rev.images.length > 0 && (
              <div className="flex gap-2 pt-1">
                {rev.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="Photo cliente reçue"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-slate-200 hover:scale-105 transition-transform"
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
              <button
                type="button"
                onClick={() => handleHelpful(rev.id)}
                className="flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Utile ({rev.helpfulCount})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Review Submission Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Laisser un avis sur votre sac Souqello</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-900 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Votre Nom & Prénom</label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Ex: Salma B."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Votre Ville au Maroc</label>
                <input
                  type="text"
                  required
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder="Ex: Casablanca, Rabat, Marrakech..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Note globale</label>
                <div className="flex gap-1 text-amber-400 cursor-pointer">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      onClick={() => setNewRating(star)}
                      className={`w-6 h-6 ${star <= newRating ? 'fill-current' : 'text-slate-300'}`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Votre commentaire d'expérience</label>
                <textarea
                  required
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Dites-nous ce que vous avez pensé de la qualité du cuir, de la livraison et du paiement au livreur..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-md cursor-pointer"
              >
                Publier mon avis vérifié
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
