import React, { useState } from 'react';
import { Flame, Phone, Mail, MapPin, Clock, MessageSquare, Send, Check, Heart } from 'lucide-react';
import { Language } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 2000);
  };

  return (
    <footer id="contact" className="bg-[#02050e] border-t border-[#0047AB]/20 text-[#d5dee6] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Info Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-[#0a1128] border border-[#0047AB]/30 mb-14 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0047AB]/20 border border-[#82C8E5]/40 flex items-center justify-center text-[#82C8E5] shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-[#6D8196]">{lang === 'en' ? 'Direct Orders & Helpline' : 'براہ راست آرڈر اور معلومات'}</p>
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-sm sm:text-base font-bold text-white hover:text-[#82C8E5] transition-colors">
                {RESTAURANT_INFO.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0047AB]/20 border border-[#82C8E5]/40 flex items-center justify-center text-[#82C8E5] shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-[#6D8196]">{lang === 'en' ? 'Service Hours' : 'اوقات کار'}</p>
              <p className="text-sm sm:text-base font-bold text-white">
                {lang === 'en' ? RESTAURANT_INFO.openingHoursEn : RESTAURANT_INFO.openingHoursUr}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-[#6D8196]">{lang === 'en' ? 'Instant WhatsApp Support' : 'واٹس ایپ ہیلپ لائن'}</p>
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-bold text-[#25D366] hover:underline"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0047AB] to-[#000080] border border-[#82C8E5]/40 flex items-center justify-center shadow-lg text-[#82C8E5]">
                <Flame className="w-6 h-6" />
              </div>
              <span className="font-serif font-bold text-2xl text-white">
                ZAIKA GRAND
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#6D8196] leading-relaxed">
              {lang === 'en'
                ? 'Pioneering traditional coal-smoked grills, Peshawar Shinwari, and authentic Mughlai delicacies in a regal family ambience.'
                : 'روایتی کوئلہ باربی کیو، پشاوری شنواری اور مغلائی کھانوں کا سب سے معتبر اور پسندیدہ نام۔'}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs px-2.5 py-1 rounded bg-[#0047AB]/20 text-[#82C8E5] border border-[#82C8E5]/30 font-mono">
                100% HALAL CERTIFIED
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              {lang === 'en' ? 'Quick Navigation' : 'اہم لنکس'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#d5dee6]">
              <li>
                <a href="#menu" className="hover:text-[#82C8E5] transition-colors">
                  {lang === 'en' ? 'Explore Full Menu' : 'مکمل مینیو'}
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-[#82C8E5] transition-colors">
                  {lang === 'en' ? 'Family Feast Deals' : 'فیملی فیسٹ ڈیلز'}
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#82C8E5] transition-colors">
                  {lang === 'en' ? 'Our Heritage & Chefs' : 'ہماری کہانی'}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#82C8E5] transition-colors">
                  {lang === 'en' ? 'Customer Testimonials' : 'کسٹمر ریویوز'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Locations */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              {lang === 'en' ? 'Our Locations' : 'ہمارے برانچز'}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#d5dee6]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#82C8E5] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Lahore Main Branch:</strong>
                  Plot 42-C, Main Boulevard, Gulberg III, Lahore
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#82C8E5] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Karachi Coastal Branch:</strong>
                  Block 4, Marine Promenade, Clifton, Karachi
                </span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              {lang === 'en' ? 'Zaika VIP Club' : 'خصوصی ڈسکاؤنٹ آفرز'}
            </h4>
            <p className="text-xs text-[#6D8196]">
              {lang === 'en'
                ? 'Subscribe to receive secret weekend discount codes and seasonal tasting menus.'
                : 'اپنا ای میل درج کریں اور ہر ہفتے خصوصی رعایت حاصل کریں۔'}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full bg-[#040816] border border-[#0047AB]/40 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#6D8196] focus:outline-none focus:border-[#82C8E5]"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#000080] hover:from-[#0055cc] hover:to-[#0047AB] text-white border border-[#82C8E5]/30 font-bold text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Subscribed!' : 'شکریہ! آپ شامل ہو گئے'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 text-[#82C8E5]" />
                    <span>{lang === 'en' ? 'Join VIP Club' : 'شامل ہوں'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#0047AB]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6D8196]">
          <p>© {new Date().getFullYear()} Zaika Grand Restaurant & Charcoal Grill. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#82C8E5] fill-[#82C8E5]" />
            <span>for authentic culinary lovers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
