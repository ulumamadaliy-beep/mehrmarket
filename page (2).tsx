'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { CartProvider, useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const REGIONS: Record<string, string[]> = {
  "Farg'ona": ["Farg'ona shahar", "Qo'qon", "Marg'ilon", "Rishton", "Quva", "Beshariq", "Dang'ara", "Yozyovon"],
  "Toshkent": ["Toshkent shahar", "Chirchiq", "Angren", "Olmaliq", "Bekobod"],
  "Samarqand": ["Samarqand shahar", "Kattaqo'rg'on", "Ishtixon", "Urgut"],
  "Buxoro": ["Buxoro shahar", "G'ijduvon", "Kogon", "Qorovulbozor"],
  "Namangan": ["Namangan shahar", "Chust", "Pop", "To'raqo'rg'on"],
  "Andijon": ["Andijon shahar", "Asaka", "Xo'jaobod", "Marhamat"],
  "Xorazm": ["Urganch", "Xiva", "Shovot", "Gurlan"],
  "Qashqadaryo": ["Qarshi", "Shahrisabz", "G'uzor", "Muborak"],
  "Surxondaryo": ["Termiz", "Denov", "Sho'rchi", "Boysun"],
  "Navoiy": ["Navoiy shahar", "Zarafshon", "Nurota", "Karmana"],
  "Jizzax": ["Jizzax shahar", "Zomin", "G'allaorol"],
  "Sirdaryo": ["Guliston", "Yangiyer", "Shirin"],
  "Qoraqalpog'iston": ["Nukus", "Mo'ynoq", "Xo'jayli", "Turtkul"],
};

function CheckoutContent() {
  const { t, language } = useLanguage();
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState({ fullname: '', phone: '+998', region: '', city: '' });
  const [otp, setOtp] = useState('');
  const [sentOtp, setSentOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const getItemName = (item: typeof items[0]) => {
    if (language === 'ru') return item.name_ru;
    if (language === 'en') return item.name_en;
    return item.name_uz;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullname.trim() || form.fullname.trim().length < 3) e.fullname = 'Iltimos to\'liq ismingizni kiriting';
    if (!form.phone.trim() || form.phone.length < 13) e.phone = 'To\'g\'ri telefon raqam kiriting';
    if (!form.region) e.region = 'Viloyat tanlang';
    if (!form.city) e.city = 'Shahar tanlang';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSendOtp = () => {
    if (!validate()) return;
    setLoading(true);
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setTimeout(() => {
      setSentOtp(mockOtp);
      setOtpSent(true);
      setLoading(false);
    }, 1200);
  };

  const handleVerifyOtp = () => {
    if (otp === sentOtp) {
      setOtpVerified(true);
      setStep(3);
    } else {
      setErrors({ otp: 'SMS kod noto\'g\'ri' });
    }
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      clearCart();
      setStep(4);
      setLoading(false);
    }, 1500);
  };

  const cities = form.region ? REGIONS[form.region] || [] : [];

  if (step === 4) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircleIcon" size={40} className="text-green-600" />
            </div>
            <h1 className="font-display text-3xl font-light mb-3">{t('checkout.success')}</h1>
            <p className="text-muted-foreground mb-8">{t('checkout.success_desc')}</p>
            <div className="bg-secondary/50 rounded-2xl p-6 mb-8 text-left space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t('checkout.fullname')}</span>
                <span className="font-medium">{form.fullname}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t('checkout.phone')}</span>
                <span className="font-medium">{form.phone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t('checkout.region')}</span>
                <span className="font-medium">{form.region}, {form.city}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">{t('checkout.shipping_free')}</span>
                <span className="font-bold text-green-600">BEPUL</span>
              </div>
            </div>
            <Link href="/"
              className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all">
              <Icon name="HomeIcon" size={16} />
              {t('checkout.back_home')}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-20 sm:pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display text-3xl sm:text-4xl font-light mb-8">{t('checkout.title')}</h1>

          {/* Steps indicator */}
          <div className="flex items-center gap-3 mb-10">
            {[
              { n: 1, label: t('checkout.step1') },
              { n: 2, label: t('checkout.step2') },
              { n: 3, label: t('checkout.step3') },
            ].map(({ n, label }) => (
              <React.Fragment key={n}>
                <div className={`flex items-center gap-2 ${step >= n ? 'text-foreground' : 'text-muted-foreground'}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    step > n ? 'bg-green-500 border-green-500 text-white' :
                    step === n ? 'border-foreground bg-foreground text-background': 'border-border bg-card'
                  }`}>
                    {step > n ? <Icon name="CheckIcon" size={12} /> : n}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{label}</span>
                </div>
                {n < 3 && <div className={`flex-1 h-px ${step > n ? 'bg-green-500' : 'bg-border'}`} />}
              </React.Fragment>
            ))}
          </div>

          {items.length === 0 && step === 1 ? (
            <div className="text-center py-20">
              <Icon name="ShoppingBagIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h2 className="font-display text-2xl font-light mb-2">{t('checkout.empty')}</h2>
              <p className="text-muted-foreground mb-6">{t('checkout.empty_desc')}</p>
              <Link href="/#catalog"
                className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all">
                {t('checkout.go_catalog')}
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left: Form Area */}
              <div className="lg:col-span-2">

                {/* Step 1: Cart Review */}
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-lg mb-4">{t('checkout.cart')}</h2>
                    {items.map(item => (
                      <div key={`${item.id}-${item.size}`}
                        className="flex items-center gap-4 bg-card border border-border rounded-2xl p-4">
                        <AppImage src={item.image} alt={getItemName(item)} width={72} height={72}
                          className="w-18 h-18 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-foreground line-clamp-1">{getItemName(item)}</p>
                          {item.size && <p className="text-xs text-muted-foreground mt-0.5">Size: {item.size}</p>}
                          <p className="text-primary font-bold mt-1">{item.price.toLocaleString()} UZS</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                            <Icon name="MinusIcon" size={12} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                            <Icon name="PlusIcon" size={12} />
                          </button>
                          <button onClick={() => removeItem(item.id)}
                            className="w-7 h-7 rounded-full text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors flex items-center justify-center ml-1">
                            <Icon name="TrashIcon" size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => setStep(2)}
                      className="w-full bg-foreground text-background py-4 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all mt-4">
                      {t('checkout.next')} →
                    </button>
                  </div>
                )}

                {/* Step 2: Registration Form */}
                {step === 2 && (
                  <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                    <h2 className="font-semibold text-lg mb-6">{t('checkout.register')}</h2>
                    <div className="space-y-4">
                      {/* Full Name */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                          {t('checkout.fullname')}
                        </label>
                        <input
                          type="text"
                          value={form.fullname}
                          onChange={e => setForm(f => ({ ...f, fullname: e.target.value }))}
                          placeholder="Abdullayev Abdulla"
                          className={`w-full bg-input border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.fullname ? 'border-red-400' : 'border-border'}`}
                        />
                        {errors.fullname && <p className="text-red-500 text-xs mt-1">{errors.fullname}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                          {t('checkout.phone')}
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          placeholder="+998 90 123 45 67"
                          className={`w-full bg-input border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.phone ? 'border-red-400' : 'border-border'}`}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>

                      {/* Region */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                          {t('checkout.region')}
                        </label>
                        <select
                          value={form.region}
                          onChange={e => setForm(f => ({ ...f, region: e.target.value, city: '' }))}
                          className={`w-full bg-input border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.region ? 'border-red-400' : 'border-border'}`}>
                          <option value="">{t('checkout.region')}</option>
                          {Object.keys(REGIONS).map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                        {errors.region && <p className="text-red-500 text-xs mt-1">{errors.region}</p>}
                      </div>

                      {/* City */}
                      {form.region && (
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                            {t('checkout.city')}
                          </label>
                          <select
                            value={form.city}
                            onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                            className={`w-full bg-input border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.city ? 'border-red-400' : 'border-border'}`}>
                            <option value="">{t('checkout.city')}</option>
                            {cities.map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                        </div>
                      )}

                      {/* OTP Section */}
                      {!otpSent ? (
                        <button onClick={handleSendOtp} disabled={loading}
                          className="w-full bg-foreground text-background py-4 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                          {loading && <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                          {t('checkout.send_otp')}
                        </button>
                      ) : (
                        <div className="space-y-3">
                          <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700">
                            {t('checkout.otp_sent')} <strong>{sentOtp}</strong>
                          </div>
                          <div>
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                              {t('checkout.otp')}
                            </label>
                            <input
                              type="text"
                              value={otp}
                              onChange={e => setOtp(e.target.value)}
                              placeholder="123456"
                              maxLength={6}
                              className={`w-full bg-input border rounded-xl px-4 py-3 text-sm text-center tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-ring ${errors.otp ? 'border-red-400' : 'border-border'}`}
                            />
                            {errors.otp && <p className="text-red-500 text-xs mt-1">{errors.otp}</p>}
                          </div>
                          <button onClick={handleVerifyOtp}
                            className="w-full bg-foreground text-background py-4 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                            {t('checkout.verify')}
                          </button>
                        </div>
                      )}
                    </div>

                    <button onClick={() => setStep(1)}
                      className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                      ← {t('checkout.back')}
                    </button>
                  </div>
                )}

                {/* Step 3: Confirm Order */}
                {step === 3 && (
                  <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                    <h2 className="font-semibold text-lg mb-6">{t('checkout.step3')}</h2>
                    <div className="space-y-4 mb-6">
                      {[
                        { label: t('checkout.fullname'), value: form.fullname },
                        { label: t('checkout.phone'), value: form.phone },
                        { label: t('checkout.region'), value: `${form.region}, ${form.city}` },
                        { label: t('checkout.shipping_free'), value: 'BEPUL ✓' },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between items-center py-3 border-b border-border">
                          <span className="text-sm text-muted-foreground">{label}</span>
                          <span className="text-sm font-semibold text-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                    <button onClick={handlePlaceOrder} disabled={loading}
                      className="w-full bg-foreground text-background py-4 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                      {loading && <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                      {t('checkout.place_order')}
                    </button>
                    <button onClick={() => setStep(2)}
                      className="mt-3 w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2 flex items-center justify-center gap-1">
                      ← {t('checkout.back')}
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                  <h3 className="font-semibold text-base mb-4">{t('checkout.total')}</h3>
                  <div className="space-y-3 mb-4">
                    {items.map(item => (
                      <div key={`sum-${item.id}-${item.size}`} className="flex justify-between text-sm">
                        <span className="text-muted-foreground line-clamp-1 flex-1 mr-2">
                          {getItemName(item)} x{item.quantity}
                        </span>
                        <span className="font-medium flex-shrink-0">{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t('checkout.shipping_free')}</span>
                      <span className="text-green-600 font-bold">BEPUL</span>
                    </div>
                    <div className="flex justify-between font-bold text-base">
                      <span>{t('checkout.total')}</span>
                      <span>{totalPrice.toLocaleString()} UZS</span>
                    </div>
                  </div>
                  {/* Free shipping banner */}
                  <div className="mt-4 flex items-center gap-2 bg-accent/30 rounded-xl px-3 py-2">
                    <Icon name="TruckIcon" size={16} className="text-primary flex-shrink-0" />
                    <span className="text-xs font-semibold text-foreground">{t('product.free_shipping')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <LanguageProvider>
      <CartProvider>
        <CheckoutContent />
      </CartProvider>
    </LanguageProvider>
  );
}