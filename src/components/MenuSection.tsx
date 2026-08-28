import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Plus, Eye, Check, SlidersHorizontal, Utensils } from 'lucide-react';
import { MenuItem, Language, CartItem } from '../types';
import { CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { DishDetailModal } from './DishDetailModal';

interface MenuSectionProps {
  lang: Language;
  onAddToCart: (cartItem: CartItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ lang, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'bestseller' | 'chef-special' | 'spicy' | 'veg'>('all');
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  // Filter menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;

      // Dietary filter match
      let dietaryMatch = true;
      if (dietaryFilter === 'bestseller') dietaryMatch = !!item.isBestSeller;
      else if (dietaryFilter === 'chef-special') dietaryMatch = !!item.isChefSpecial;
      else if (dietaryFilter === 'spicy') dietaryMatch = item.spicyLevel >= 2;
      else if (dietaryFilter === 'veg') dietaryMatch = !!item.isVeg;

      // Search query match
      const query = searchQuery.toLowerCase().trim();
      const searchMatch =
        !query ||
        item.nameEn.toLowerCase().includes(query) ||
        item.nameUr.toLowerCase().includes(query) ||
        item.descriptionEn.toLowerCase().includes(query) ||
        item.descriptionUr.toLowerCase().includes(query) ||
        item.ingredientsEn.some((i) => i.toLowerCase().includes(query));

      return categoryMatch && dietaryMatch && searchMatch;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart({
      item,
      quantity: 1,
      spicePreference: item.spicyLevel > 1 ? 'medium' : 'mild',
    });

    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 800);
  };

  return (
    <section id="menu" className="py-20 bg-[#05130e] relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#059669]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#059669]/20 border border-[#34d399]/40 text-[#34d399] text-xs font-semibold uppercase tracking-widest mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Authentic Gastronomy' : 'ہمارا لذیذ مینیو'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            {lang === 'en' ? 'Signature Dining Menu' : 'ذائقہ دار پکوان اور خاص مینیو'}
          </h2>
          <p className="text-[#d1fae5]/80 text-sm sm:text-base">
            {lang === 'en'
              ? 'Every dish is slow-cooked with heirloom spices, pure Desi Ghee, and fresh organic ingredients to deliver an authentic culinary masterpiece.'
              : 'ہر ڈش خالص دیسی گھی، تازہ مصالحہ جات اور روایتی ترکیب کے ساتھ تیار کی جاتی ہے۔'}
          </p>
        </div>

        {/* Search & Dietary Filters Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 bg-[#0a221a] p-4 rounded-2xl border border-[#10b981]/30 shadow-xl">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#86efac]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search kebabs, karahi, biryani, platters...' : 'کباب، کڑاہی، بریانی، پلیٹرز تلاش کریں...'}
              className="w-full bg-[#04100c] border border-[#10b981]/40 rounded-xl pl-11 pr-4 py-2.5 text-sm text-[#f2fbf6] placeholder-[#5e8174] focus:outline-none focus:border-[#34d399] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#34d399] hover:text-white bg-[#059669]/30 px-2 py-1 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Dietary Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              id="filter-all"
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'all'
                  ? 'bg-[#10b981] text-[#05130e] font-extrabold shadow-md border border-[#6ee7b7]'
                  : 'bg-[#04100c] text-[#e2e8f0] hover:bg-[#0d2a20] border border-[#10b981]/30'
              }`}
            >
              {lang === 'en' ? 'All Items' : 'تمام'}
            </button>
            <button
              id="filter-bestseller"
              onClick={() => setDietaryFilter('bestseller')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'bestseller'
                  ? 'bg-[#10b981] text-[#05130e] font-extrabold shadow-md border border-[#6ee7b7]'
                  : 'bg-[#04100c] text-[#e2e8f0] hover:bg-[#0d2a20] border border-[#10b981]/30'
              }`}
            >
              🔥 {lang === 'en' ? 'Bestsellers' : 'مقبول ترین'}
            </button>
            <button
              id="filter-chef"
              onClick={() => setDietaryFilter('chef-special')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'chef-special'
                  ? 'bg-[#10b981] text-[#05130e] font-extrabold shadow-md border border-[#6ee7b7]'
                  : 'bg-[#04100c] text-[#e2e8f0] hover:bg-[#0d2a20] border border-[#10b981]/30'
              }`}
            >
              ★ {lang === 'en' ? "Chef's Pick" : 'شیف کی پسند'}
            </button>
            <button
              id="filter-spicy"
              onClick={() => setDietaryFilter('spicy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'spicy'
                  ? 'bg-[#10b981] text-[#05130e] font-extrabold shadow-md border border-[#6ee7b7]'
                  : 'bg-[#04100c] text-[#e2e8f0] hover:bg-[#0d2a20] border border-[#10b981]/30'
              }`}
            >
              🌶️ {lang === 'en' ? 'Spicy' : 'تیکھا'}
            </button>
            <button
              id="filter-veg"
              onClick={() => setDietaryFilter('veg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'veg'
                  ? 'bg-[#10b981] text-[#05130e] font-extrabold shadow-md border border-[#6ee7b7]'
                  : 'bg-[#04100c] text-[#e2e8f0] hover:bg-[#0d2a20] border border-[#10b981]/30'
              }`}
            >
              🌱 {lang === 'en' ? 'Vegetarian' : 'سبزی'}
            </button>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((m) => m.category === cat.id).length;

            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap text-sm font-semibold transition-all shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#059669] to-[#047857] text-white border border-[#34d399]/60 shadow-lg shadow-[#059669]/30 scale-102 font-bold'
                    : 'bg-[#0a221a] text-[#e2e8f0] hover:bg-[#12382c] border border-[#10b981]/25'
                }`}
              >
                <span>{lang === 'en' ? cat.nameEn : cat.nameUr}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-white/20 text-[#fef08a]' : 'bg-[#04100c] text-[#86efac]/80'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#0a221a] rounded-2xl border border-[#10b981]/30">
            <Utensils className="w-12 h-12 text-[#86efac]/50 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-1">
              {lang === 'en' ? 'No Dishes Found' : 'کوئی ڈش نہیں ملی'}
            </h3>
            <p className="text-sm text-[#86efac]/80 mb-4">
              {lang === 'en'
                ? 'Try searching for something else or clearing the filters.'
                : 'براہ کرم کوئی دوسرا لفظ تلاش کریں یا فلٹرز ری سیٹ کریں۔'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#05130e] font-bold text-xs border border-[#6ee7b7]/40"
            >
              {lang === 'en' ? 'Reset All Filters' : 'تمام فلٹرز ری سیٹ کریں'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isAdded = !!addedItemIds[item.id];

              return (
                <div
                  key={item.id}
                  id={`menu-item-card-${item.id}`}
                  onClick={() => setSelectedItemForModal(item)}
                  className="group bg-[#0a221a] border border-[#10b981]/25 hover:border-[#34d399]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#059669]/40 flex flex-col cursor-pointer"
                >
                  {/* Item Image with Badges */}
                  <div className="relative h-52 overflow-hidden bg-[#04100c]">
                    <img
                      src={item.image}
                      alt={item.nameEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a221a] via-transparent to-black/30" />

                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.isChefSpecial && (
                        <span className="px-2 py-0.5 rounded-md bg-[#059669] border border-[#34d399]/50 text-white text-[11px] font-bold shadow-md flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#fef08a]" />
                          {lang === 'en' ? "Chef's Pick" : 'شیف سپیشل'}
                        </span>
                      )}
                      {item.isBestSeller && (
                        <span className="px-2 py-0.5 rounded-md bg-[#d97706] border border-[#fef08a]/40 text-white text-[11px] font-bold shadow-md">
                          🔥 {lang === 'en' ? 'Bestseller' : 'مقبول'}
                        </span>
                      )}
                      {item.isVeg && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[11px] font-bold shadow-md">
                          🌱 {lang === 'en' ? 'Veg' : 'سبزی'}
                        </span>
                      )}
                    </div>

                    {/* Quick View Button on Hover */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#04100c]/85 backdrop-blur-sm text-[#34d399] text-xs font-medium border border-[#34d399]/30">
                        <Eye className="w-3.5 h-3.5" />
                        {lang === 'en' ? 'View Details' : 'تفصیلات'}
                      </span>
                    </div>
                  </div>

                  {/* Item Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name & Spice Meter */}
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-serif font-bold text-lg text-white group-hover:text-[#34d399] transition-colors leading-snug">
                          {lang === 'en' ? item.nameEn : item.nameUr}
                        </h3>
                        {/* Spice Meter */}
                        {item.spicyLevel > 0 && (
                          <div
                            className="flex items-center shrink-0 text-[#f59e0b]"
                            title={`Spice Level: ${item.spicyLevel}/3`}
                          >
                            {Array.from({ length: item.spicyLevel }).map((_, i) => (
                              <Flame key={i} className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-[#86efac]/90 mb-2 font-medium">
                        {lang === 'en' ? item.nameUr : item.nameEn}
                      </p>

                      <p className="text-[#d1fae5]/80 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                        {lang === 'en' ? item.descriptionEn : item.descriptionUr}
                      </p>
                    </div>

                    {/* Pricing & Quick Add Action */}
                    <div className="pt-3 border-t border-[#10b981]/20 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-lg sm:text-xl font-extrabold text-[#34d399]">
                          Rs. {item.price.toLocaleString()}
                        </div>
                        {item.originalPrice && (
                          <div className="text-[11px] text-[#86efac]/60 line-through">
                            Rs. {item.originalPrice.toLocaleString()}
                          </div>
                        )}
                      </div>

                      <button
                        id={`btn-quick-add-${item.id}`}
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 ${
                          isAdded
                            ? 'bg-emerald-400 text-black'
                            : 'bg-gradient-to-r from-[#059669] to-[#047857] hover:from-[#10b981] hover:to-[#059669] text-white border border-[#34d399]/40 shadow-sm'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{lang === 'en' ? 'Added!' : 'شامل!'}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-[#fef08a]" />
                            <span>{lang === 'en' ? 'Add' : 'شامل کریں'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Integration */}
      <DishDetailModal
        item={selectedItemForModal}
        isOpen={!!selectedItemForModal}
        onClose={() => setSelectedItemForModal(null)}
        onAddToCart={onAddToCart}
        lang={lang}
      />
    </section>
  );
};
