import React, { useState } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, User, Sparkles } from 'lucide-react';
import { Language, Review } from '../types';
import { REVIEWS } from '../data/restaurantData';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: 'Just now',
      commentEn: newComment,
      commentUr: newComment,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      tag: 'Verified Diner',
    };

    setReviews([newRev, ...reviews]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setNewAuthor('');
      setNewComment('');
    }, 800);
  };

  return (
    <section id="reviews" className="py-20 bg-[#05130e] relative border-t border-[#10b981]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#059669]/20 border border-[#34d399]/40 text-[#34d399] text-xs font-semibold uppercase tracking-widest mb-3">
              <Star className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
              <span>{lang === 'en' ? 'Customer Voices' : 'ہمارے معزز مہمانوں کے تاثرات'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              {lang === 'en' ? 'Loved by Food Enthusiasts' : 'کھانے کے شائقین کا اعتماد'}
            </h2>
          </div>

          {/* Action button to leave review */}
          <button
            id="btn-open-review-modal"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0a221a] hover:bg-[#059669] text-[#34d399] hover:text-white border border-[#10b981]/40 text-sm font-bold transition-all shadow-md active:scale-95"
          >
            <Plus className="w-4 h-4 text-[#f59e0b]" />
            <span>{lang === 'en' ? 'Share Your Experience' : 'اپنی رائے شیئر کریں'}</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#0a221a] p-6 rounded-2xl border border-[#10b981]/25 flex flex-col justify-between space-y-4 hover:border-[#34d399]/50 transition-colors shadow-lg"
            >
              <div className="space-y-3">
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'fill-[#f59e0b] text-[#f59e0b]'
                          : 'fill-[#5e8174]/40 text-[#5e8174]/40'
                      }`}
                    />
                  ))}
                  <span className="text-xs text-[#86efac]/60 ml-2 font-mono">{rev.date}</span>
                </div>

                <p className="text-[#d1fae5]/90 text-xs sm:text-sm leading-relaxed italic">
                  "{lang === 'en' ? rev.commentEn : rev.commentUr}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-3 pt-3 border-t border-[#10b981]/20">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#34d399]/40"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{rev.author}</h4>
                  <span className="text-[11px] text-[#34d399] font-medium">{rev.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {isModalOpen && (
        <div
          id="review-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-[#0a221a] border border-[#10b981]/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif font-bold text-xl text-white mb-1">
              {lang === 'en' ? 'Write a Review' : 'اپنی رائے درج کریں'}
            </h3>
            <p className="text-xs text-[#86efac]/70 mb-4">
              {lang === 'en'
                ? 'Your feedback helps us continuously elevate our dining standards.'
                : 'آپ کا فیڈبیک ہمارے لیے انتہائی قیمتی ہے۔'}
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#d1fae5] mb-1">
                  {lang === 'en' ? 'Your Name' : 'آپ کا نام'} *
                </label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. Bilal Khan"
                  className="w-full bg-[#04100c] border border-[#10b981]/40 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#34d399]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#d1fae5] mb-1">
                  {lang === 'en' ? 'Rating' : 'ستارے / ریٹنگ'}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1 text-[#f59e0b] hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newRating ? 'fill-[#f59e0b]' : 'text-[#5e8174]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#d1fae5] mb-1">
                  {lang === 'en' ? 'Review / Comments' : 'تاثرات'} *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={lang === 'en' ? 'Tell us what you enjoyed most...' : 'کھانے اور سروس کے بارے میں لکھیں...'}
                  className="w-full bg-[#04100c] border border-[#10b981]/40 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#34d399] resize-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/10 text-stone-300 text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  {lang === 'en' ? 'Cancel' : 'منسوخ'}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#047857] text-white font-bold text-xs border border-[#34d399]/40 shadow-md"
                >
                  {isSubmitted
                    ? (lang === 'en' ? 'Submitted!' : 'شامل ہو گیا!')
                    : (lang === 'en' ? 'Post Review' : 'ارسال کریں')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
