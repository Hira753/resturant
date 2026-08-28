import React, { useState } from 'react';
import { Tag, Users, Check, ShoppingBag, Flame, Sparkles } from 'lucide-react';
import { Language, CartItem } from '../types';
import { SPECIAL_DEALS, MENU_ITEMS } from '../data/restaurantData';

interface SpecialDealsProps {
  lang: Language;
  onAddToCart: (cartItem: CartItem) => void;
}

export const SpecialDeals: React.FC<SpecialDealsProps> = ({ lang, onAddToCart }) => {
  const [addedDealIds, setAddedDealIds] = useState<Record<string, boolean>>({});

  const handleAddDeal = (deal: typeof SPECIAL_DEALS[0]) => {
    // Map deal to CartItem format
    const mockItem = {
      id: deal.id,
      nameEn: deal.titleEn,
      nameUr: deal.titleUr,
      category: 'deals',
      price: deal.price,
      originalPrice: deal.originalPrice,
      descriptionEn: deal.descriptionEn,
      descriptionUr: deal.descriptionUr,
      image: deal.image,
      spicyLevel: 2 as const,
      serves: deal.servesCount,
      prepTime: '25-30 mins',
      ingredientsEn: deal.includesEn,
      ingredientsUr: deal.includesUr,
    };

    onAddToCart({
      item: mockItem,
      quantity: 1,
      spicePreference: 'medium',
    });

    setAddedDealIds((prev) => ({ ...prev, [deal.id]: true }));
    setTimeout(() => {
      setAddedDealIds((prev) => ({ ...prev, [deal.id]: false }));
    }, 800);
  };

  return (
    <section id="deals" className="py-20 bg-[#05130e] relative overflow-hidden border-y border-[#10b981]/20">
      {/* Glow background */}
      <div className="absolute -top-32 right-0 w-96 h-96 bg-[#059669]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#059669]/20 border border-[#34d399]/40 text-[#34d399] text-xs font-semibold uppercase tracking-widest mb-3">
            <Tag className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>{lang === 'en' ? 'Limited Time Offers' : 'خصوصی فیملی ڈیلز اور پیکجز'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            {lang === 'en' ? 'Royal Feast Platters & Combos' : 'شاہی فیملی پلیٹرز اور بچت پیکجز'}
          </h2>
          <p className="text-[#d1fae5]/80 text-sm sm:text-base">
            {lang === 'en'
              ? 'Complete multi-course feasts curated for family gatherings, friends hangouts, and celebrations at exclusive promotional prices.'
              : 'خاندان اور دوستوں کے لیے تیار کیے گئے شاندار کمبینیشنز جو آپ کے کھانے کے لطف کو دوبالا کر دیں۔'}
          </p>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPECIAL_DEALS.map((deal) => {
            const isAdded = !!addedDealIds[deal.id];
            const discountPercent = Math.round(
              ((deal.originalPrice - deal.price) / deal.originalPrice) * 100
            );

            return (
              <div
                key={deal.id}
                id={`deal-card-${deal.id}`}
                className="bg-[#0a221a] border border-[#10b981]/30 hover:border-[#34d399]/60 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div>
                  {/* Top Image & Discount Tag */}
                  <div className="relative h-56 overflow-hidden bg-[#04100c]">
                    <img
                      src={deal.image}
                      alt={deal.titleEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a221a] via-transparent to-black/30" />

                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-[#d97706] to-[#b45309] text-white text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 border border-[#fef08a]/40">
                        <Sparkles className="w-3.5 h-3.5 text-[#fef08a]" />
                        {lang === 'en' ? deal.tagEn : deal.tagUr}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-4 bg-[#04100c]/85 backdrop-blur-md px-3 py-1 rounded-lg border border-[#34d399]/30 flex items-center gap-1.5 text-xs text-[#34d399]">
                      <Users className="w-3.5 h-3.5" />
                      <span>{deal.servesCount}</span>
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="p-6">
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-white mb-1">
                      {lang === 'en' ? deal.titleEn : deal.titleUr}
                    </h3>
                    <p className="text-xs text-[#86efac]/90 font-medium mb-3">
                      {lang === 'en' ? deal.titleUr : deal.titleEn}
                    </p>
                    <p className="text-[#d1fae5]/80 text-xs sm:text-sm leading-relaxed mb-5">
                      {lang === 'en' ? deal.descriptionEn : deal.descriptionUr}
                    </p>

                    {/* What is included */}
                    <div className="space-y-2 mb-6 bg-[#04100c] p-4 rounded-xl border border-[#10b981]/25">
                      <p className="text-xs uppercase font-bold text-[#86efac]/70 tracking-wider">
                        {lang === 'en' ? 'Includes inside this platter:' : 'اس پلیٹر میں شامل ہیں:'}
                      </p>
                      <ul className="space-y-1.5">
                        {(lang === 'en' ? deal.includesEn : deal.includesUr).map((inc, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#f2fbf6]">
                            <Check className="w-4 h-4 text-[#34d399] shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Pricing & CTA */}
                <div className="p-6 pt-0 border-t border-[#10b981]/20">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs text-[#86efac]/70 font-medium">
                        {lang === 'en' ? 'Special Combo Price' : 'رعایتی قیمت'}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#34d399]">
                          Rs. {deal.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-[#86efac]/50 line-through">
                          Rs. {deal.originalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-[#fef08a] bg-[#d97706]/30 border border-[#f59e0b]/50 px-2.5 py-1 rounded-md">
                      SAVE {discountPercent}%
                    </span>
                  </div>

                  <button
                    id={`btn-order-deal-${deal.id}`}
                    onClick={() => handleAddDeal(deal)}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg active:scale-98 border border-[#34d399]/40 ${
                      isAdded
                        ? 'bg-emerald-400 text-black'
                        : 'bg-gradient-to-r from-[#059669] via-[#10b981] to-[#047857] hover:from-[#10b981] hover:to-[#059669] text-[#05130e] font-extrabold shadow-[#059669]/30'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span>{lang === 'en' ? 'Deal Added to Cart!' : 'ڈیل کارٹ میں شامل ہو گئی!'}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5 text-[#05130e]" />
                        <span>{lang === 'en' ? 'Order This Deal' : 'یہ ڈیل آرڈر کریں'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
