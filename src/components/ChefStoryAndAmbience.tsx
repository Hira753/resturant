import React from 'react';
import { Flame, Heart, Sparkles, ShieldCheck, Award, UtensilsCrossed } from 'lucide-react';
import { Language } from '../types';

interface ChefStoryAndAmbienceProps {
  lang: Language;
}

export const ChefStoryAndAmbience: React.FC<ChefStoryAndAmbienceProps> = ({ lang }) => {
  const highlights = [
    {
      titleEn: '100% Halal Prime Meat',
      titleUr: 'خالص حلال تازہ گوشت',
      descEn: 'Fresh daily cuts of mutton and chicken, strictly inspected with zero preservatives.',
      descUr: 'روزانہ کا تازہ مٹن اور چکن، بغیر کسی کیمیکل یا پریزرویٹوز کے۔',
    },
    {
      titleEn: 'Real Hardwood Charcoal',
      titleUr: 'اصلی لکڑی کا کوئلہ',
      descEn: 'Smoky, deep aromas infused at 450°C glowing temperatures for maximum tenderness.',
      descUr: 'قدرتی کوئلے کی دھیمی آنچ جو گوشت کو نرم اور خوشبودار بناتی ہے۔',
    },
    {
      titleEn: 'Organic Spices & Pure Desi Ghee',
      titleUr: 'خالص دیسی گھی اور مصالحے',
      descEn: 'Hand-ground cardamom, whole cinnamon quills, saffron, and pure churned butter.',
      descUr: 'ہاتھ سے پیسے ہوئے مصالحہ جات اور مکھن کا لاجواب روایتی تڑکہ۔',
    },
    {
      titleEn: 'Royal Rooftop & Family Cabins',
      titleUr: 'روف ٹاپ اور فیملی کیبنز',
      descEn: 'Starlit open-air seating alongside cozy private family spaces for tranquil dining.',
      descUr: 'کھلی فضا میں ستاروں تلے ڈائننگ اور پرسکون خاندانی ماحول۔',
    },
  ];

  return (
    <section id="story" className="py-20 bg-[#05130e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Story */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#059669]/20 border border-[#34d399]/40 text-[#34d399] text-xs font-semibold uppercase tracking-widest mb-4">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Our Heritage & Passion' : 'ہماری کہانی اور روایات'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight mb-6 leading-tight">
              {lang === 'en' ? (
                <>
                  Crafting Royal Memories <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34d399] via-[#6ee7b7] to-[#f59e0b]">
                    Over Fire & Hearth
                  </span>
                </>
              ) : (
                <span className="font-urdu leading-relaxed">
                  روایتی ترکیبوں سے لے کر <br />
                  <span className="text-[#34d399]">کوئلے کے لائیو تڑکے تک</span>
                </span>
              )}
            </h2>

            <p className="text-[#d1fae5]/80 text-sm sm:text-base leading-relaxed mb-8">
              {lang === 'en'
                ? 'Founded on the timeless culinary traditions of Peshawar, Lahore, and Karachi, Zaika Grand brings you recipes perfected across three generations. Our master ustaads honor the age-old art of slow clay-pot dum cooking and high-heat charcoal searing.'
                : 'ذائقہ گرینڈ میں ہم روایتی کھانوں کو اصل انداز میں پیش کرتے ہیں۔ پشاور کی شنواری سے لے کر لکھنؤ کی دم بریانی اور لاہوری کڑاہی تک، ہر نوالے میں اصلی ذائقہ اور مہمان نوازی شامل ہے۔'}
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#0a221a] p-4 rounded-xl border border-[#10b981]/30 space-y-1 hover:border-[#34d399]/50 transition-colors shadow-md"
                >
                  <h4 className="font-bold text-[#34d399] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 shrink-0 text-[#f59e0b]" />
                    <span>{lang === 'en' ? item.titleEn : item.titleUr}</span>
                  </h4>
                  <p className="text-xs text-[#86efac]/70 leading-relaxed">
                    {lang === 'en' ? item.descEn : item.descUr}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Bento Gallery */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              <div className="rounded-2xl overflow-hidden h-48 sm:h-64 border border-[#10b981]/40 shadow-xl group">
                <img
                  src="https://res.cloudinary.com/vmrqb5bk/image/upload/v1787916979/cld-sample-4.jpg"
                  alt="Zaika Grand Chef Gourmet Dish"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 sm:h-44 border border-[#10b981]/40 shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80"
                  alt="Live Charcoal BBQ Skewers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-6">
              <div className="rounded-2xl overflow-hidden h-36 sm:h-44 border border-[#10b981]/40 shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                  alt="Rooftop Night Lights"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 sm:h-64 border border-[#10b981]/40 shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                  alt="Restaurant Dining Atmosphere"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
