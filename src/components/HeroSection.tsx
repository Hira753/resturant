import React from 'react';
import { Sparkles, ArrowRight, Tag, Clock, Award, ShieldCheck, Flame } from 'lucide-react';
import { Language } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';
import heroDiningBg from '../assets/images/hero_dining_table_1787917610555.jpg';

interface HeroSectionProps {
  lang: Language;
  onScrollToMenu: () => void;
  onScrollToDeals: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onScrollToMenu,
  onScrollToDeals,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Rich Background with layered gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroDiningBg}
          alt="Fine Dining Table Setup"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.38] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05130e] via-[#05130e]/80 to-[#05130e]/50" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#064e3b]/30 to-[#05130e]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Tag Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#059669]/20 border border-[#34d399]/40 text-[#34d399] text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm shadow-md animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#f59e0b]" />
          <span>
            {lang === 'en'
              ? '★ 100% Halal Prime Cuts • Live Charcoal Grill • Royal Emerald Rooftop'
              : '★ خالص حلال گوشت • لائیو کوئلہ باربی کیو • شاہی روف ٹاپ'}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.15] mb-6">
          {lang === 'en' ? (
            <>
              Taste the Legacy of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34d399] via-[#6ee7b7] to-[#f59e0b]">
                Charcoal Grills & Royal Handis
              </span>
            </>
          ) : (
            <span className="font-urdu leading-relaxed">
              روایتی ذائقوں اور شاہی باربی کیو کا <br />
              <span className="text-[#34d399]">لاجواب دسترخوان</span>
            </span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-[#d1fae5]/90 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
          {lang === 'en'
            ? 'Immerse your senses in authentic Peshawar Shinwari, succulent Mutton Kebabs, saffron-infused Dum Biryani, and gourmet steaks prepared live by master chefs.'
            : 'پشاور کی روایتی شنواری کڑاہی، خوشبودار دم بریانی، ملائی بوٹی اور لائیو کوئلے کے کباب کے ساتھ اپنے خاندان کے ہمراہ ایک یادگار شام گزاریں۔'}
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <button
            id="hero-btn-explore-menu"
            onClick={onScrollToMenu}
            className="flex items-center gap-2.5 bg-gradient-to-r from-[#059669] via-[#10b981] to-[#047857] hover:from-[#10b981] hover:to-[#059669] text-[#05130e] font-extrabold px-8 py-4 rounded-xl text-base transition-all shadow-xl shadow-[#059669]/35 hover:shadow-[#10b981]/60 hover:-translate-y-0.5 active:translate-y-0 border border-[#6ee7b7]/50"
          >
            <span>{lang === 'en' ? 'Explore Our Menu' : 'مینیو دیکھیں'}</span>
            <ArrowRight className="w-5 h-5 text-[#05130e]" />
          </button>

          <button
            id="hero-btn-special-deals"
            onClick={onScrollToDeals}
            className="flex items-center gap-2.5 bg-[#0a221a]/90 hover:bg-[#12382c] border border-[#10b981]/40 hover:border-[#34d399] text-[#34d399] font-bold px-7 py-4 rounded-xl text-base transition-all backdrop-blur-sm shadow-lg hover:-translate-y-0.5"
          >
            <Tag className="w-5 h-5 text-[#f59e0b]" />
            <span>{lang === 'en' ? 'Special Deals & Platters' : 'خصوصی فیملی ڈیلز'}</span>
          </button>
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-[#0a221a]/85 border border-[#10b981]/30 backdrop-blur-md flex items-center gap-3 text-left shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-[#059669]/20 border border-[#34d399]/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <div>
              <p className="text-xs text-[#86efac]/80 font-medium">
                {lang === 'en' ? 'Foodie Rating' : 'کسٹمر ریٹنگ'}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">4.9 / 5.0 (2,400+)</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0a221a]/85 border border-[#10b981]/30 backdrop-blur-md flex items-center gap-3 text-left shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-[#059669]/20 border border-[#34d399]/30 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#34d399]" />
            </div>
            <div>
              <p className="text-xs text-[#86efac]/80 font-medium">
                {lang === 'en' ? 'Opening Hours' : 'اوقات'}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">12:00 PM – 01:00 AM</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0a221a]/85 border border-[#10b981]/30 backdrop-blur-md flex items-center gap-3 text-left shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-[#059669]/20 border border-[#34d399]/30 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <div>
              <p className="text-xs text-[#86efac]/80 font-medium">
                {lang === 'en' ? 'Live Cooking' : 'لائیو کچن'}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                {lang === 'en' ? 'Charcoal Wood Fire' : 'کوئلہ اور دیسی گھی'}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0a221a]/85 border border-[#10b981]/30 backdrop-blur-md flex items-center gap-3 text-left shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-[#059669]/20 border border-[#34d399]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#34d399]" />
            </div>
            <div>
              <p className="text-xs text-[#86efac]/80 font-medium">
                {lang === 'en' ? 'Hygiene Standard' : 'صفائی کا معیار'}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">100% Certified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
