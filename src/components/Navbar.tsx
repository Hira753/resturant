import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, Phone, ShoppingBag, Calendar, Globe, Menu as MenuIcon, X, Flame } from 'lucide-react';
import { Language } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onScrollToMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  cartCount,
  onOpenCart,
  onScrollToMenu,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { nameEn: 'Home', nameUr: 'ہوم', href: '#home' },
    { nameEn: 'Menu', nameUr: 'مینیو', href: '#menu' },
    { nameEn: 'Deals & Combos', nameUr: 'خصوصی ڈیلز', href: '#deals' },
    { nameEn: 'Ambience & Story', nameUr: 'ہمارا ماحول', href: '#story' },
    { nameEn: 'Reviews', nameUr: 'آراء', href: '#reviews' },
    { nameEn: 'Contact', nameUr: 'رابطہ', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#040816]/95 backdrop-blur-md border-b border-[#0047AB]/30 py-3 shadow-2xl shadow-black/70'
          : 'bg-gradient-to-b from-[#040816]/95 via-[#040816]/70 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          id="nav-brand-logo"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#0047AB] to-[#000080] border border-[#82C8E5]/40 flex items-center justify-center shadow-lg shadow-[#0047AB]/30 group-hover:scale-105 transition-transform">
            <Flame className="w-6 h-6 text-[#82C8E5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-white">
                ZAIKA
              </span>
              <span className="text-xs uppercase tracking-widest text-[#82C8E5] border border-[#82C8E5]/40 bg-[#0047AB]/20 px-1.5 py-0.5 rounded font-mono hidden sm:inline-block">
                GRAND
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-[#6D8196] tracking-wider font-medium">
              {lang === 'en' ? 'RESTAURANT & GRILL' : 'ریسٹورنٹ اور باربی کیو'}
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              id={`nav-link-${link.nameEn.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-[#d5dee6] hover:text-[#82C8E5] transition-colors tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#82C8E5] hover:after:w-full after:transition-all"
            >
              {lang === 'en' ? link.nameEn : link.nameUr}
            </a>
          ))}
        </nav>

        {/* Right Actions (Language, Cart, Reservation Button) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle */}
          <button
            id="btn-language-toggle"
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#0047AB]/40 bg-[#0047AB]/15 hover:bg-[#0047AB]/30 text-[#82C8E5] text-xs sm:text-sm font-medium transition-all"
            title={lang === 'en' ? 'اردو میں تبدیل کریں' : 'Switch to English'}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'اردو' : 'English'}</span>
          </button>

          {/* Cart Trigger */}
          <button
            id="btn-nav-cart"
            onClick={onOpenCart}
            className="relative p-2.5 rounded-lg bg-[#0a1128] hover:bg-[#0f1b3d] border border-[#0047AB]/40 text-[#82C8E5] transition-all focus:outline-none"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span
                id="cart-badge-count"
                className="absolute -top-1.5 -right-1.5 bg-[#0047AB] border border-[#82C8E5] text-white font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse"
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Order / Menu CTA Button (Desktop) */}
          <button
            id="btn-nav-order"
            onClick={onScrollToMenu}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-[#0047AB] to-[#000080] hover:from-[#0055cc] hover:to-[#0047AB] text-white border border-[#82C8E5]/30 font-bold px-4 py-2 rounded-lg text-sm transition-all shadow-lg shadow-[#0047AB]/30 hover:shadow-[#0047AB]/50 active:scale-95"
          >
            <UtensilsCrossed className="w-4 h-4 text-[#82C8E5]" />
            <span>{lang === 'en' ? 'Order Online' : 'آن لائن آرڈر'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#0a1128] text-[#82C8E5] border border-[#0047AB]/40"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#040816] border-b border-[#0047AB]/30 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-[#d5dee6] hover:bg-[#0047AB]/20 hover:text-[#82C8E5] transition-colors text-base font-medium"
              >
                {lang === 'en' ? link.nameEn : link.nameUr}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#6D8196]/20 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToMenu();
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#0047AB] to-[#000080] text-white font-bold py-2.5 rounded-lg text-sm border border-[#82C8E5]/30 shadow-md"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#82C8E5]" />
              <span>{lang === 'en' ? 'Order Online' : 'آن لائن آرڈر'}</span>
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full flex items-center justify-center gap-2 bg-[#0a1128] text-[#82C8E5] font-semibold py-2.5 rounded-lg text-sm border border-[#0047AB]/40"
            >
              <Phone className="w-4 h-4" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
