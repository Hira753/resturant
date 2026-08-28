/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { SpecialDeals } from './components/SpecialDeals';
import { ChefStoryAndAmbience } from './components/ChefStoryAndAmbience';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccessData, setOrderSuccessData] = useState<any | null>(null);

  // Cart operations
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prevItems) => {
      // Check if same item with same options already exists
      const existingIndex = prevItems.findIndex(
        (ci) =>
          ci.item.id === newItem.item.id &&
          ci.selectedOption === newItem.selectedOption &&
          ci.spicePreference === newItem.spicePreference &&
          ci.specialInstructions === newItem.specialInstructions
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      } else {
        return [...prevItems, newItem];
      }
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDeals = () => {
    const el = document.getElementById('deals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-[#05130e] text-[#f2fbf6] flex flex-col ${lang === 'ur' ? 'font-urdu' : ''}`}>
      {/* Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToMenu={scrollToMenu}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection
          lang={lang}
          onScrollToMenu={scrollToMenu}
          onScrollToDeals={scrollToDeals}
        />

        <MenuSection
          lang={lang}
          onAddToCart={handleAddToCart}
        />

        <SpecialDeals
          lang={lang}
          onAddToCart={handleAddToCart}
        />

        <ChefStoryAndAmbience
          lang={lang}
        />

        <ReviewsSection
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderSuccess={(orderData) => {
          setOrderSuccessData(orderData);
        }}
        lang={lang}
      />

      {/* Order Confirmation Live Tracking Modal */}
      <OrderSuccessModal
        isOpen={!!orderSuccessData}
        orderData={orderSuccessData}
        onClose={() => setOrderSuccessData(null)}
        lang={lang}
      />
    </div>
  );
}
