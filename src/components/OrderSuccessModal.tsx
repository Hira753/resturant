import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Clock, CookingPot, Bike, MapPin, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface OrderSuccessModalProps {
  orderData: any;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderData,
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen || !orderData) return null;

  const [activeStep, setActiveStep] = useState(1);

  // Simulate progress
  useEffect(() => {
    const timer1 = setTimeout(() => setActiveStep(2), 3000);
    return () => clearTimeout(timer1);
  }, []);

  return (
    <div
      id="order-success-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#0a1128] border border-[#0047AB]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="btn-close-order-success"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6D8196] hover:text-white p-1 rounded-lg bg-black/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#0047AB]/20 text-[#82C8E5] border border-[#82C8E5]/40 flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle className="w-9 h-9" />
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-[#82C8E5] font-mono font-bold">
              {lang === 'en' ? 'ORDER RECEIVED & CONFIRMED' : 'آرڈر موصول اور تصدیق شدہ'}
            </span>
            <h3 className="text-2xl font-serif font-bold text-white mt-1">
              {lang === 'en' ? 'Kitchen is Fired Up!' : 'باورچی خانے میں تیاری جاری ہے!'}
            </h3>
            <p className="text-xs text-[#6D8196] mt-1">
              Order ID: <span className="text-[#82C8E5] font-mono font-bold">#{orderData.orderId}</span>
            </p>
          </div>

          {/* Progress Tracker */}
          <div className="bg-[#070c1e] p-4 rounded-2xl border border-[#0047AB]/20 space-y-4 text-left">
            <div className="flex items-center justify-between text-xs text-[#d5dee6] font-medium">
              <span>{lang === 'en' ? 'Estimated Prep & Delivery:' : 'متوقع وقت:'}</span>
              <span className="text-[#82C8E5] font-bold">30 - 45 Mins</span>
            </div>

            {/* Stepper */}
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className={`p-2 rounded-xl border ${activeStep >= 1 ? 'border-[#82C8E5] bg-[#0047AB]/30 text-white font-bold' : 'border-white/5 text-[#6D8196]'}`}>
                <CheckCircle className="w-4 h-4 mx-auto mb-1 text-[#82C8E5]" />
                <span>{lang === 'en' ? '1. Confirmed' : '1. تصدیق'}</span>
              </div>
              <div className={`p-2 rounded-xl border ${activeStep >= 2 ? 'border-[#82C8E5] bg-[#0047AB]/30 text-white font-bold' : 'border-white/5 text-[#6D8196]'}`}>
                <CookingPot className="w-4 h-4 mx-auto mb-1 text-[#82C8E5]" />
                <span>{lang === 'en' ? '2. Cooking' : '2. کچن میں تیار'}</span>
              </div>
              <div className={`p-2 rounded-xl border ${activeStep >= 3 ? 'border-[#82C8E5] bg-[#0047AB]/30 text-white font-bold' : 'border-white/5 text-[#6D8196]'}`}>
                <Bike className="w-4 h-4 mx-auto mb-1 text-[#82C8E5]" />
                <span>{lang === 'en' ? '3. On the Way' : '3. روانہ'}</span>
              </div>
            </div>
          </div>

          {/* Order Details Brief */}
          <div className="bg-[#070c1e] p-4 rounded-2xl border border-[#0047AB]/20 text-left text-xs space-y-2">
            <div className="flex justify-between text-[#d5dee6]">
              <span>{lang === 'en' ? 'Customer:' : 'گاہک:'}</span>
              <span className="font-semibold text-white">{orderData.customerName} ({orderData.customerPhone})</span>
            </div>
            {orderData.deliveryAddress && (
              <div className="flex justify-between text-[#d5dee6]">
                <span>{lang === 'en' ? 'Address:' : 'پتہ:'}</span>
                <span className="font-semibold text-white truncate max-w-[200px]">{orderData.deliveryAddress}</span>
              </div>
            )}
            {orderData.tableNumber && (
              <div className="flex justify-between text-[#d5dee6]">
                <span>{lang === 'en' ? 'Table:' : 'ٹیبل:'}</span>
                <span className="font-semibold text-[#82C8E5]">{orderData.tableNumber}</span>
              </div>
            )}
            <div className="flex justify-between text-[#d5dee6] pt-1 border-t border-[#0047AB]/20">
              <span>{lang === 'en' ? 'Total Amount:' : 'کل رقم:'}</span>
              <span className="font-bold text-[#82C8E5] text-sm">Rs. {orderData.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 pt-2">
            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                `Hello Zaika Restaurant! Inquiring about my order #${orderData.orderId} for ${orderData.customerName}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{lang === 'en' ? 'Track / Chat on WhatsApp' : 'واٹس ایپ پر رابطہ کریں'}</span>
            </a>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[#d5dee6] text-xs font-semibold transition-all"
            >
              {lang === 'en' ? 'Back to Restaurant' : 'بیک ٹو ریسٹورنٹ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
