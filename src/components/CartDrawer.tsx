import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MapPin, Phone, User, Sparkles, Tag, Check, MessageSquare, Utensils } from 'lucide-react';
import { CartItem, Language } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOrderSuccess: (orderData: any) => void;
  lang: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderSuccess,
  lang,
}) => {
  if (!isOpen) return null;

  const [orderType, setOrderType] = useState<'delivery' | 'takeaway' | 'dinein'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'online'>('cod');
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Calculations
  const subtotal = items.reduce((acc, curr) => {
    const extra = curr.selectedOption?.includes('Platter') ? 1100 : 0;
    return acc + (curr.item.price + extra) * curr.quantity;
  }, 0);

  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? RESTAURANT_INFO.deliveryFee : 0;
  const tax = Math.round(subtotal * RESTAURANT_INFO.taxRate);
  const total = Math.max(0, subtotal + deliveryFee + tax - appliedDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'ZAIKA10') {
      const disc = Math.round(subtotal * 0.1);
      setAppliedDiscount(disc);
      setCouponSuccess(lang === 'en' ? '10% Discount Applied!' : '10 فیصد رعایت شامل کر دی گئی!');
      setCouponError('');
    } else if (code === 'WELCOME') {
      setAppliedDiscount(200);
      setCouponSuccess(lang === 'en' ? 'Rs. 200 Discount Applied!' : '200 روپے رعایت شامل!');
      setCouponError('');
    } else {
      setCouponError(lang === 'en' ? 'Invalid Promo Code (Try ZAIKA10)' : 'غلط پرومو کوڈ (ZAIKA10 آزمائیں)');
      setCouponSuccess('');
    }
  };

  const handlePlaceOrder = (isWhatsApp = false) => {
    if (items.length === 0) return;
    if (!customerName.trim() || !customerPhone.trim()) {
      alert(lang === 'en' ? 'Please enter your name and phone number.' : 'براہ کرم اپنا نام اور فون نمبر درج کریں۔');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      alert(lang === 'en' ? 'Please enter your delivery address.' : 'براہ کرم ڈیلیوری کا پتہ درج کریں۔');
      return;
    }
    if (orderType === 'dinein' && !tableNumber.trim()) {
      alert(lang === 'en' ? 'Please specify your table number.' : 'براہ کرم ٹیبل نمبر درج کریں۔');
      return;
    }

    const orderId = `ZK-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderData = {
      orderId,
      orderType,
      customerName,
      customerPhone,
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
      tableNumber: orderType === 'dinein' ? tableNumber : undefined,
      items: [...items],
      subtotal,
      deliveryFee,
      tax,
      discount: appliedDiscount,
      total,
      paymentMethod,
      createdAt: new Date().toLocaleTimeString(),
    };

    if (isWhatsApp) {
      // Build WhatsApp message
      const itemsList = items
        .map(
          (i, idx) =>
            `${idx + 1}. *${i.item.nameEn}* x ${i.quantity} = Rs. ${
              i.item.price * i.quantity
            }${i.spicePreference ? ` (${i.spicePreference})` : ''}`
        )
        .join('\n');

      const waText = `*NEW ORDER #${orderId}*\n*Customer:* ${customerName}\n*Phone:* ${customerPhone}\n*Type:* ${orderType.toUpperCase()}\n${
        orderType === 'delivery' ? `*Address:* ${deliveryAddress}\n` : ''
      }${orderType === 'dinein' ? `*Table:* ${tableNumber}\n` : ''}\n*ITEMS:*\n${itemsList}\n\n*Subtotal:* Rs. ${subtotal}\n*Tax:* Rs. ${tax}\n*Delivery:* Rs. ${deliveryFee}\n*Discount:* Rs. ${appliedDiscount}\n*GRAND TOTAL:* Rs. ${total}\n*Payment:* ${paymentMethod.toUpperCase()}`;

      window.open(
        `https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
          waText
        )}`,
        '_blank'
      );
    }

    onOrderSuccess(orderData);
    onClearCart();
    onClose();
  };

  return (
    <div
      id="cart-drawer-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end animate-fade-in"
      onClick={onClose}
    >
      <div
        id="cart-drawer-panel"
        className="w-full max-w-lg bg-[#0a221a] border-l border-[#10b981]/30 h-full flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-[#05130e] border-b border-[#10b981]/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#059669]/20 border border-[#34d399]/40 flex items-center justify-center text-[#34d399]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white">
                {lang === 'en' ? 'Your Food Basket' : 'آپ کی آرڈر ٹوکری'}
              </h2>
              <p className="text-xs text-[#86efac]/70">
                {items.length} {lang === 'en' ? 'item(s) selected' : 'اشیاء موجود ہیں'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-cart"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-black/40 hover:bg-[#059669] text-[#86efac]/70 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-[#86efac]/50">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {lang === 'en' ? 'Your Basket is Empty' : 'آپ کی ٹوکری خالی ہے'}
                </h3>
                <p className="text-xs text-[#86efac]/70 max-w-xs mx-auto">
                  {lang === 'en'
                    ? 'Explore our mouth-watering BBQ, Karahi, and Biryani to add your favorites!'
                    : 'ہمارے مینیو سے باربی کیو، کڑاہی یا بریانی منتخب کریں۔'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#047857] text-white border border-[#34d399]/40 font-bold text-xs hover:from-[#10b981] hover:to-[#059669] transition-all shadow-md"
              >
                {lang === 'en' ? 'Explore Menu' : 'مینیو دیکھیں'}
              </button>
            </div>
          ) : (
            <>
              {/* Order Type Toggle */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#34d399] font-semibold mb-2">
                  {lang === 'en' ? 'Order Fulfillment Type' : 'آرڈر کی قسم منتخب کریں'}
                </label>
                <div className="grid grid-cols-3 gap-2 bg-[#04100c] p-1.5 rounded-xl border border-[#10b981]/20">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                      orderType === 'delivery'
                        ? 'bg-gradient-to-r from-[#059669] to-[#047857] text-white border border-[#34d399]/50 shadow-md font-extrabold'
                        : 'text-[#86efac]/70 hover:text-white'
                    }`}
                  >
                    🛵 {lang === 'en' ? 'Delivery' : 'ڈیلیوری'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-gradient-to-r from-[#059669] to-[#047857] text-white border border-[#34d399]/50 shadow-md font-extrabold'
                        : 'text-[#86efac]/70 hover:text-white'
                    }`}
                  >
                    🛍️ {lang === 'en' ? 'Takeaway' : 'ٹیک اوے'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('dinein')}
                    className={`py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                      orderType === 'dinein'
                        ? 'bg-gradient-to-r from-[#059669] to-[#047857] text-white border border-[#34d399]/50 shadow-md font-extrabold'
                        : 'text-[#86efac]/70 hover:text-white'
                    }`}
                  >
                    🍽️ {lang === 'en' ? 'Dine-In' : 'ڈائن ان'}
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold text-[#34d399] tracking-wider">
                    {lang === 'en' ? 'Order Summary' : 'آرڈر کی تفصیل'}
                  </span>
                  <button
                    onClick={onClearCart}
                    className="text-[11px] text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{lang === 'en' ? 'Clear All' : 'صاف کریں'}</span>
                  </button>
                </div>

                {items.map((cartItem, idx) => (
                  <div
                    key={idx}
                    className="bg-[#04100c] border border-[#10b981]/20 rounded-xl p-3.5 flex gap-3 items-center"
                  >
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.nameEn}
                      className="w-14 h-14 rounded-lg object-cover bg-black/40 shrink-0 border border-white/5"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-white truncate">
                        {lang === 'en' ? cartItem.item.nameEn : cartItem.item.nameUr}
                      </h4>
                      <p className="text-xs text-[#34d399] font-semibold">
                        Rs. {cartItem.item.price.toLocaleString()} each
                      </p>
                      {cartItem.spicePreference && (
                        <span className="text-[10px] text-[#86efac]/60 block capitalize">
                          Spice: {cartItem.spicePreference}
                        </span>
                      )}
                      {cartItem.specialInstructions && (
                        <span className="text-[10px] text-[#86efac]/60 italic block truncate">
                          Note: "{cartItem.specialInstructions}"
                        </span>
                      )}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 bg-[#0a221a] rounded-lg p-1 border border-[#10b981]/30 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(idx, cartItem.quantity - 1)}
                        className="w-6 h-6 rounded bg-white/5 hover:bg-[#059669] text-white flex items-center justify-center text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white w-4 text-center">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(idx, cartItem.quantity + 1)}
                        className="w-6 h-6 rounded bg-white/5 hover:bg-[#059669] text-white flex items-center justify-center text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => onRemoveItem(idx)}
                      className="text-[#86efac]/60 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Coupon Code Section */}
              <div className="bg-[#04100c] p-3.5 rounded-xl border border-[#10b981]/20">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (e.g. ZAIKA10)"
                    className="flex-1 bg-[#0a221a] border border-[#10b981]/30 rounded-lg px-3 py-2 text-xs text-white uppercase placeholder-[#5e8174] focus:outline-none focus:border-[#34d399]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-[#059669]/30 text-[#34d399] hover:bg-[#059669] hover:text-white border border-[#34d399]/30 rounded-lg text-xs font-bold transition-all"
                  >
                    {lang === 'en' ? 'Apply' : 'کوپن لگائیں'}
                  </button>
                </form>
                {couponSuccess && (
                  <p className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1">
                    <Check className="w-3 h-3" /> {couponSuccess}
                  </p>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-400 mt-1.5">{couponError}</p>
                )}
              </div>

              {/* Customer Info Form */}
              <div className="space-y-3 bg-[#04100c] p-4 rounded-xl border border-[#10b981]/20">
                <h4 className="text-xs uppercase font-bold text-[#34d399] tracking-wider">
                  {lang === 'en' ? 'Customer Information' : 'آپ کی تفصیلات'}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <input
                      id="cart-customer-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={lang === 'en' ? 'Your Name *' : 'آپ کا نام *'}
                      className="w-full bg-[#0a221a] border border-[#10b981]/30 rounded-lg px-3 py-2 text-xs text-white placeholder-[#5e8174] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                  <div>
                    <input
                      id="cart-customer-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={lang === 'en' ? 'Phone / WhatsApp *' : 'فون نمبر *'}
                      className="w-full bg-[#0a221a] border border-[#10b981]/30 rounded-lg px-3 py-2 text-xs text-white placeholder-[#5e8174] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                </div>

                {orderType === 'delivery' && (
                  <div>
                    <input
                      id="cart-delivery-address"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={lang === 'en' ? 'Complete Street & House Address *' : 'مکمل پتہ درج کریں *'}
                      className="w-full bg-[#0a221a] border border-[#10b981]/30 rounded-lg px-3 py-2 text-xs text-white placeholder-[#5e8174] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                )}

                {orderType === 'dinein' && (
                  <div>
                    <input
                      id="cart-table-number"
                      type="text"
                      required
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder={lang === 'en' ? 'Table Number (e.g. Table 14) *' : 'ٹیبل نمبر درج کریں *'}
                      className="w-full bg-[#0a221a] border border-[#10b981]/30 rounded-lg px-3 py-2 text-xs text-white placeholder-[#5e8174] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#34d399] font-semibold mb-2">
                  {lang === 'en' ? 'Payment Method' : 'ادائیگی کا طریقہ'}
                </label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-2.5 rounded-lg border text-center font-medium transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#34d399] bg-[#059669]/30 text-white font-bold'
                        : 'border-[#10b981]/20 bg-[#04100c] text-[#86efac]/70'
                    }`}
                  >
                    💵 {lang === 'en' ? 'Cash on Delivery' : 'کیش آن ڈیلیوری'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 rounded-lg border text-center font-medium transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#34d399] bg-[#059669]/30 text-white font-bold'
                        : 'border-[#10b981]/20 bg-[#04100c] text-[#86efac]/70'
                    }`}
                  >
                    💳 {lang === 'en' ? 'Card at Doorstep' : 'کارڈ مشین'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('online')}
                    className={`p-2.5 rounded-lg border text-center font-medium transition-all ${
                      paymentMethod === 'online'
                        ? 'border-[#34d399] bg-[#059669]/30 text-white font-bold'
                        : 'border-[#10b981]/20 bg-[#04100c] text-[#86efac]/70'
                    }`}
                  >
                    📱 JazzCash / Online
                  </button>
                </div>
              </div>

              {/* Bill Breakdown */}
              <div className="bg-[#04100c] p-4 rounded-xl border border-[#10b981]/20 space-y-2 text-xs">
                <div className="flex justify-between text-[#d1fae5]/80">
                  <span>{lang === 'en' ? 'Subtotal' : 'کل قیمت'}</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between text-[#d1fae5]/80">
                    <span>{lang === 'en' ? 'Delivery Charges' : 'ڈیلیوری چارجز'}</span>
                    <span>Rs. {deliveryFee.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#d1fae5]/80">
                  <span>{lang === 'en' ? 'Govt Taxes & Service (5%)' : 'ٹیکس اور سروس'}</span>
                  <span>Rs. {tax.toLocaleString()}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>{lang === 'en' ? 'Discount Applied' : 'رعایت'}</span>
                    <span>-Rs. {appliedDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#10b981]/20 flex justify-between text-sm sm:text-base font-extrabold text-white">
                  <span>{lang === 'en' ? 'Grand Total' : 'کل رقم'}</span>
                  <span className="text-[#34d399]">Rs. {total.toLocaleString()}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-[#05130e] border-t border-[#10b981]/20 space-y-2">
            <button
              id="btn-place-order-now"
              onClick={() => handlePlaceOrder(false)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#047857] hover:from-[#10b981] hover:to-[#059669] text-[#05130e] font-extrabold border border-[#34d399]/40 text-sm transition-all shadow-lg active:scale-98 flex items-center justify-center gap-2"
            >
              <span>
                {lang === 'en'
                  ? `Place Order • Rs. ${total.toLocaleString()}`
                  : `آرڈر کنفرم کریں • Rs. ${total.toLocaleString()}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="btn-place-order-whatsapp"
              onClick={() => handlePlaceOrder(true)}
              className="w-full py-2.5 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{lang === 'en' ? 'Order via WhatsApp Directly' : 'واٹس ایپ کے ذریعے آرڈر کریں'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
