import React, { useState } from 'react';
import { X, Flame, Clock, Users, Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { MenuItem, Language, CartItem } from '../types';

interface DishDetailModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  lang: Language;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
  lang,
}) => {
  if (!isOpen || !item) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
  const [spicePreference, setSpicePreference] = useState<'mild' | 'medium' | 'hot'>('medium');
  const [notes, setNotes] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  const selectedOption = item.options?.[0]?.choices[selectedOptionIndex];
  const calculatedPrice = (item.price + (selectedOption?.extraPrice || 0)) * quantity;

  const handleAdd = () => {
    onAddToCart({
      item,
      quantity,
      selectedOption: selectedOption ? selectedOption.label : undefined,
      spicePreference,
      specialInstructions: notes.trim() || undefined,
    });
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 600);
  };

  return (
    <div
      id="dish-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0a1128] border border-[#0047AB]/40 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-dish-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-[#0047AB] text-white flex items-center justify-center border border-[#82C8E5]/30 transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Header Image & Tags */}
          <div className="relative h-56 sm:h-72 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-4 overflow-hidden">
            <img
              src={item.image}
              alt={item.nameEn}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-black/40" />

            <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
              {item.isChefSpecial && (
                <span className="px-2.5 py-1 rounded-md bg-[#0047AB] border border-[#82C8E5]/40 text-[#82C8E5] text-xs font-bold shadow-md">
                  ★ {lang === 'en' ? "Chef's Special" : 'شیف سپیشل'}
                </span>
              )}
              {item.isBestSeller && (
                <span className="px-2.5 py-1 rounded-md bg-[#000080] border border-[#82C8E5]/40 text-white text-xs font-bold shadow-md">
                  🔥 {lang === 'en' ? 'Bestseller' : 'سب سے زیادہ پسندیدہ'}
                </span>
              )}
              {item.isVeg && (
                <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-bold shadow-md">
                  🌱 {lang === 'en' ? 'Vegetarian' : 'خالص سبزی'}
                </span>
              )}
            </div>
          </div>

          {/* Titles & Pricing */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[#0047AB]/20 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-1">
                {lang === 'en' ? item.nameEn : item.nameUr}
              </h2>
              <p className="text-sm text-[#82C8E5] font-medium">
                {lang === 'en' ? item.nameUr : item.nameEn}
              </p>
            </div>
            <div className="text-right sm:text-right">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#82C8E5]">
                Rs. {item.price.toLocaleString()}
              </span>
              {item.originalPrice && (
                <span className="block text-xs text-[#6D8196] line-through">
                  Rs. {item.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Info Pills */}
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#d5dee6]">
            <div className="flex items-center gap-1.5 bg-[#070c1e] px-3 py-1.5 rounded-lg border border-[#0047AB]/30">
              <Users className="w-4 h-4 text-[#82C8E5]" />
              <span>{item.serves}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#070c1e] px-3 py-1.5 rounded-lg border border-[#0047AB]/30">
              <Clock className="w-4 h-4 text-[#82C8E5]" />
              <span>{item.prepTime}</span>
            </div>
            {item.calories && (
              <div className="flex items-center gap-1.5 bg-[#070c1e] px-3 py-1.5 rounded-lg border border-[#0047AB]/30">
                <Flame className="w-4 h-4 text-[#82C8E5]" />
                <span>{item.calories} kcal</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#82C8E5] font-semibold mb-2">
              {lang === 'en' ? 'Description' : 'تفصیل'}
            </h3>
            <p className="text-sm sm:text-base text-[#d5dee6] leading-relaxed">
              {lang === 'en' ? item.descriptionEn : item.descriptionUr}
            </p>
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#82C8E5] font-semibold mb-2">
              {lang === 'en' ? 'Key Ingredients' : 'اہم اجزاء'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(lang === 'en' ? item.ingredientsEn : item.ingredientsUr).map((ing, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#070c1e] text-[#d5dee6] px-2.5 py-1 rounded-md border border-[#0047AB]/30"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Options (Portion Size) if present */}
          {item.options && item.options.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-wider text-[#82C8E5] font-semibold mb-2">
                {lang === 'en' ? item.options[0].name : 'سائز منتخب کریں'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.options[0].choices.map((choice, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOptionIndex(idx)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-sm font-medium transition-all ${
                      selectedOptionIndex === idx
                        ? 'border-[#82C8E5] bg-[#0047AB]/30 text-white shadow-md'
                        : 'border-[#0047AB]/30 bg-[#070c1e] text-[#d5dee6] hover:border-[#82C8E5]/40'
                    }`}
                  >
                    <span>{choice.label}</span>
                    {choice.extraPrice !== 0 && (
                      <span className="text-xs text-[#82C8E5]">
                        {choice.extraPrice > 0 ? `+Rs. ${choice.extraPrice}` : `-Rs. ${Math.abs(choice.extraPrice)}`}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spice Level Preference */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#82C8E5] font-semibold mb-2">
              {lang === 'en' ? 'Spice Preference' : 'مرچ کا انتخاب'}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'mild', labelEn: 'Mild (Light)', labelUr: 'کم مرچ' },
                { id: 'medium', labelEn: 'Medium (Standard)', labelUr: 'درمیانی' },
                { id: 'hot', labelEn: 'Extra Spicy 🔥', labelUr: 'تیز مرچ' },
              ].map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSpicePreference(sp.id as any)}
                  className={`p-2.5 rounded-lg border text-xs sm:text-sm font-medium text-center transition-all ${
                    spicePreference === sp.id
                      ? 'border-[#82C8E5] bg-[#0047AB]/30 text-white font-bold'
                      : 'border-[#0047AB]/30 bg-[#070c1e] text-[#d5dee6] hover:border-[#82C8E5]/40'
                  }`}
                >
                  {lang === 'en' ? sp.labelEn : sp.labelUr}
                </button>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <label
              htmlFor="special-dish-notes"
              className="block text-xs uppercase tracking-wider text-[#82C8E5] font-semibold mb-2"
            >
              {lang === 'en' ? 'Cooking Instructions (Optional)' : 'خصوصی ہدایات (اختیاری)'}
            </label>
            <input
              id="special-dish-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Less oil, extra lemon, well done' : 'مثال: کم تیل، اضافی لیموں وغیرہ'}
              className="w-full bg-[#070c1e] border border-[#0047AB]/30 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#6D8196] focus:outline-none focus:border-[#82C8E5]"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#040816] border-t border-[#0047AB]/20 flex items-center justify-between gap-4">
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-[#070c1e] border border-[#0047AB]/30 rounded-xl p-1.5">
            <button
              id="btn-modal-qty-minus"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-black/40 hover:bg-[#0047AB] text-white flex items-center justify-center transition-colors disabled:opacity-40"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-sm sm:text-base text-white w-6 text-center">
              {quantity}
            </span>
            <button
              id="btn-modal-qty-plus"
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg bg-black/40 hover:bg-[#0047AB] text-white flex items-center justify-center transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Order CTA */}
          <button
            id="btn-modal-add-to-cart"
            onClick={handleAdd}
            disabled={isAdded}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base transition-all shadow-lg ${
              isAdded
                ? 'bg-emerald-500 text-black'
                : 'bg-gradient-to-r from-[#0047AB] to-[#000080] hover:from-[#0055cc] hover:to-[#0047AB] text-white border border-[#82C8E5]/30 shadow-md active:scale-98'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-5 h-5" />
                <span>{lang === 'en' ? 'Added to Order!' : 'آرڈر میں شامل ہو گیا!'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5 text-[#82C8E5]" />
                <span>
                  {lang === 'en' ? `Add to Order • Rs. ${calculatedPrice.toLocaleString()}` : `آرڈر میں شامل کریں • Rs. ${calculatedPrice.toLocaleString()}`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
