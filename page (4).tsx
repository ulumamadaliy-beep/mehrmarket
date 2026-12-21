'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { CartProvider, useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { products } from '@/data/products';

function HomePageContent() {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'clothes' | 'toys' | 'shoes'>('clothes');
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [showFavoritesPanel, setShowFavoritesPanel] = useState(false);
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('littleswan_favorites');
    if (stored) {
      try {setFavorites(JSON.parse(stored));} catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('littleswan_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Scroll reveal
  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  // Spotlight card mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const getProductName = (p: typeof products[0]) => {
    if (language === 'ru') return p.name_ru;
    if (language === 'en') return p.name_en;
    return p.name_uz;
  };

  const getSeasonName = (p: typeof products[0]) => {
    if (language === 'ru') return p.season_ru;
    if (language === 'en') return p.season_en;
    return p.season_uz;
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      showToast(isFav ? t('product.removed_favorites') : t('product.added_favorites'));
      return isFav ? prev.filter((f) => f !== id) : [...prev, id];
    });
  };

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({
      id: p.id,
      name_uz: p.name_uz,
      name_ru: p.name_ru,
      name_en: p.name_en,
      price: p.price,
      image: p.image
    });
    setAddedIds((prev) => [...prev, p.id]);
    setTimeout(() => setAddedIds((prev) => prev.filter((id) => id !== p.id)), 1500);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleTabClick = (tab: 'clothes' | 'toys' | 'shoes') => {
    if (tab === 'toys' || tab === 'shoes') {
      setShowComingSoon(true);
    } else {
      setActiveTab(tab);
    }
  };

  const clothingProducts = products.filter((p) => p.category === 'clothes');
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-background">
      <Header
        onFavoritesClick={() => setShowFavoritesPanel(true)}
        favoritesCount={favorites.length} />
      

      {/* Toast */}
      {toast &&
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-foreground text-background px-5 py-3 rounded-full text-sm font-medium shadow-lg animate-in">
          {toast}
        </div>
      }

      {/* Favorites Panel */}
      {showFavoritesPanel &&
      <div className="fixed inset-0 z-[90] flex">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowFavoritesPanel(false)} />
          <div className="relative ml-auto w-full max-w-sm bg-background h-full shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="font-display text-xl font-semibold">{t('nav.favorites')} ({favorites.length})</h2>
              <button onClick={() => setShowFavoritesPanel(false)} className="p-2 hover:bg-secondary rounded-full transition-colors">
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {favoriteProducts.length === 0 ?
            <p className="text-center text-muted-foreground py-12 text-sm">{t('checkout.empty')}</p> :

            favoriteProducts.map((p) =>
            <Link key={p.id} href={`/product-detail?id=${p.id}`} onClick={() => setShowFavoritesPanel(false)}
            className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary transition-colors spotlight-card">
                    <AppImage src={p.image} alt={getProductName(p)} width={56} height={56}
              className="w-14 h-14 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-1">{getProductName(p)}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.price.toLocaleString()} UZS</p>
                    </div>
                    <button onClick={(e) => {e.preventDefault();toggleFavorite(p.id);}}
              className="p-1.5 text-primary hover:text-foreground transition-colors">
                      <Icon name="HeartIcon" size={18} variant="solid" className="text-primary" />
                    </button>
                  </Link>
            )
            }
            </div>
          </div>
        </div>
      }

      {/* Coming Soon Modal */}
      {showComingSoon &&
      <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowComingSoon(false)} />
          <div className="relative bg-card border border-border rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="ClockIcon" size={32} className="text-primary" />
            </div>
            <h3 className="font-display text-2xl font-semibold mb-3">{t('catalog.coming_soon')}</h3>
            <p className="text-muted-foreground text-sm mb-6">{t('catalog.coming_soon_desc')}</p>
            <button onClick={() => setShowComingSoon(false)}
          className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
              {t('catalog.close')}
            </button>
          </div>
        </div>
      }

      {/* HERO SECTION — Asymmetric split with beams */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16 sm:pt-20">
        {/* Animated background beams */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute left-1/4 top-0 w-px h-full bg-primary/5 overflow-hidden">
            <div className="beam" />
          </div>
          <div className="absolute left-2/4 top-0 w-px h-full bg-primary/5 overflow-hidden">
            <div className="beam beam-delay-1" />
          </div>
          <div className="absolute left-3/4 top-0 w-px h-full bg-primary/5 overflow-hidden">
            <div className="beam beam-delay-2" />
          </div>
        </div>

        {/* Soft gradient orbs */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 lg:py-20">

            {/* Left: Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Badge */}
              <div className="animate-in" style={{ animationDelay: '0.1s' }}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold tracking-widest text-primary uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  {t('hero.badge')}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-light leading-[1.0] tracking-tight text-foreground animate-in"
              style={{ animationDelay: '0.2s' }}>
                {t('hero.title').split('\n').map((line, i) =>
                <span key={i} className={`block ${i === 1 ? 'italic text-primary' : ''}`}>{line}</span>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed max-w-lg animate-in"
              style={{ animationDelay: '0.3s' }}>
                {t('hero.subtitle')}
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 animate-in" style={{ animationDelay: '0.4s' }}>
                <Link href="/#catalog"
                className="group inline-flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  {t('hero.cta')}
                  <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="https://t.me/swan_baby_1" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-foreground px-8 py-4 rounded-full font-semibold text-sm hover:bg-accent transition-colors">
                  <Icon name="ChatBubbleLeftEllipsisIcon" size={16} />
                  Telegram
                </a>
              </div>

              {/* Free Shipping Badge */}
              <div className="inline-flex items-center gap-2 bg-accent/40 border border-accent rounded-xl px-4 py-3 w-fit animate-in"
              style={{ animationDelay: '0.5s' }}>
                <Icon name="TruckIcon" size={18} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">{t('hero.shipping')}</span>
              </div>
            </div>

            {/* Right: Stats + Image */}
            <div className="lg:col-span-5 flex flex-col gap-6 animate-in" style={{ animationDelay: '0.6s' }}>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 border-b border-border pb-6">
                {[
                { value: '120+', label: t('hero.stat1') },
                { value: '2K+', label: t('hero.stat2') },
                { value: '3', label: t('hero.stat3') }].
                map((stat, i) =>
                <div key={i} className="text-center">
                    <div className="font-display text-3xl sm:text-4xl italic text-foreground">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 font-semibold">{stat.label}</div>
                  </div>
                )}
              </div>

              {/* Hero Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full max-w-sm mx-auto lg:mx-0">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_145c8d363-1767722380938.png"
                  alt="Baby wearing soft pastel cotton romper, white background, bright natural lighting"
                  fill
                  className="object-cover"
                  priority />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                {/* Floating price tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl p-3 border border-border">
                  <p className="text-xs text-muted-foreground">{t('catalog.tab.clothes')}</p>
                  <p className="font-semibold text-foreground text-sm">Paxta Romper</p>
                  <p className="text-primary font-bold">189 000 UZS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG SECTION */}
      <section id="catalog" className="py-16 sm:py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 animate-on-scroll">
            <span className="text-xs font-bold tracking-[0.4em] text-muted-foreground uppercase mb-4 block">
              {t('catalog.subtitle')}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
              {t('catalog.title')}
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 mb-10 animate-on-scroll">
            {[
            { key: 'clothes', label: t('catalog.tab.clothes') },
            { key: 'toys', label: t('catalog.tab.toys') },
            { key: 'shoes', label: t('catalog.tab.shoes') }].
            map((tab) =>
            <button key={tab.key}
            onClick={() => handleTabClick(tab.key as 'clothes' | 'toys' | 'shoes')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeTab === tab.key ?
            'bg-foreground text-background' :
            'bg-card text-muted-foreground hover:bg-secondary border border-border'}`
            }>
                {tab.label}
              </button>
            )}
          </div>

          {/* Product Grid — Bento style with varied sizes */}
          {/* BENTO AUDIT: 6 cards
               Row 1: [col-1-2: Product1 cs-2] [col-3: Product2 cs-1] [col-4: Product3 cs-1]  (lg: 4-col)
               Row 2: [col-1: Product4 cs-1] [col-2: Product5 cs-1] [col-3-4: Product6 cs-2]
               Placed 6/6 ✓ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {clothingProducts.map((p, index) => {
              const isWide = index === 0 || index === 5;
              return (
                <div key={p.id}
                className={`group spotlight-card bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-primary/30 animate-on-scroll ${
                isWide ? 'sm:col-span-2' : ''}`
                }
                style={{ transitionDelay: `${index * 80}ms` }}>
                  {/* Product Image */}
                  <div className={`relative overflow-hidden ${isWide ? 'aspect-[16/9]' : 'aspect-square'}`}>
                    <AppImage
                      src={p.image}
                      alt={`${getProductName(p)} — ${getSeasonName(p)} baby clothing, soft pastel tones`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    
                    {/* Free shipping badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                      {t('catalog.free_shipping')}
                    </div>
                    {/* Favorite button */}
                    <button
                      onClick={() => toggleFavorite(p.id)}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <Icon
                        name="HeartIcon"
                        size={16}
                        variant={favorites.includes(p.id) ? 'solid' : 'outline'}
                        className={favorites.includes(p.id) ? 'text-primary' : 'text-muted-foreground'} />
                      
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <Link href={`/product-detail?id=${p.id}`}
                      className="font-semibold text-foreground text-sm leading-snug hover:text-primary transition-colors line-clamp-2">
                        {getProductName(p)}
                      </Link>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {t('catalog.season')}: {getSeasonName(p)}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground text-base">{p.price.toLocaleString()} UZS</span>
                      <div className="flex items-center gap-2">
                        <Link href={`/product-detail?id=${p.id}`}
                        className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                          <Icon name="EyeIcon" size={14} />
                        </Link>
                        <button
                          onClick={() => handleAddToCart(p)}
                          className={`px-3 py-2 rounded-full text-xs font-bold transition-all ${
                          addedIds.includes(p.id) ?
                          'bg-green-100 text-green-700' : 'bg-foreground text-background hover:bg-primary hover:text-primary-foreground'}`
                          }>
                          {addedIds.includes(p.id) ? t('catalog.added') : t('catalog.add_cart')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>);

            })}
          </div>
        </div>
      </section>

      {/* TRUST / SHIPPING SECTION */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Image */}
            <div className="relative animate-on-scroll">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <AppImage
                  src="https://images.unsplash.com/photo-1665175120679-0a84477b63f7"
                  alt="Baby in warm winter suit, bright airy studio, white background, well-lit natural light"
                  fill
                  className="object-cover" />
                
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-5 shadow-xl animate-float">
                <Icon name="TruckIcon" size={28} className="text-primary mb-2" />
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">Free Shipping</p>
                <p className="text-xs text-muted-foreground">O'zbekiston bo'ylab</p>
              </div>
            </div>

            {/* Right: Trust Points */}
            <div className="animate-on-scroll space-y-8">
              <div>
                <span className="text-xs font-bold tracking-[0.4em] text-muted-foreground uppercase mb-4 block">
                  {t('shipping.title')}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-light tracking-tight leading-tight">
                  {language === 'uz' && <><span className="block">Xavfsiz.</span><span className="block italic text-primary">Yumshoq. Bepul.</span></>}
                  {language === 'ru' && <><span className="block">Безопасно.</span><span className="block italic text-primary">Мягко. Бесплатно.</span></>}
                  {language === 'en' && <><span className="block">Safe.</span><span className="block italic text-primary">Soft. Free.</span></>}
                </h2>
              </div>

              <div className="space-y-6">
                {[
                { icon: 'TruckIcon', title: t('hero.shipping'), desc: language === 'uz' ? "Barcha buyurtmalar O'zbekiston bo'ylab bepul yetkaziladi." : language === 'ru' ? "Все заказы доставляются бесплатно по всему Узбекистану." : "All orders are delivered free across Uzbekistan." },
                { icon: 'ShieldCheckIcon', title: language === 'uz' ? '100% Organik Mato' : language === 'ru' ? '100% Органическая ткань' : '100% Organic Fabric', desc: language === 'uz' ? "Chaqaloq terisiga xavfsiz, sertifikatlangan organik matolar." : language === 'ru' ? "Сертифицированные органические ткани, безопасные для кожи малыша." : "Certified organic fabrics, safe for baby skin." },
                { icon: 'StarIcon', title: language === 'uz' ? 'Premium Sifat' : language === 'ru' ? 'Премиальное качество' : 'Premium Quality', desc: language === 'uz' ? "Har bir tikuv ishonchli va chiroyli. Uzun muddatli foydalanish uchun." : language === 'ru' ? "Каждый стежок надёжный и красивый. Для долгосрочного использования." : "Every stitch is reliable and beautiful. Built for long-term use." }].
                map((item, i) =>
                <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon name={item.icon as 'TruckIcon'} size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/#catalog"
              className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all">
                {t('hero.cta')}
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 sm:py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left */}
            <div className="lg:col-span-7 animate-on-scroll">
              <span className="text-xs font-bold tracking-[0.4em] text-muted-foreground uppercase mb-6 block">
                {t('about.title')}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight mb-8 leading-tight">
                {language === 'uz' && <><span className="block">Sevgi bilan</span><span className="block italic text-primary">yaratilgan.</span></>}
                {language === 'ru' && <><span className="block">Создано</span><span className="block italic text-primary">с любовью.</span></>}
                {language === 'en' && <><span className="block">Made with</span><span className="block italic text-primary">love.</span></>}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-10">
                {t('about.desc')}
              </p>
              <div className="flex items-center gap-4">
                <a href="https://www.instagram.com/_little_swan_baby" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-card border border-border px-5 py-3 rounded-full text-sm font-semibold text-foreground hover:border-primary hover:bg-secondary transition-all">
                  <Icon name="CameraIcon" size={16} />
                  Instagram
                </a>
                <a href="https://t.me/swan_baby_1" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-card border border-border px-5 py-3 rounded-full text-sm font-semibold text-foreground hover:border-primary hover:bg-secondary transition-all">
                  <Icon name="ChatBubbleLeftEllipsisIcon" size={16} />
                  Telegram
                </a>
              </div>
            </div>

            {/* Right: Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-end animate-on-scroll">
              <div className="bg-card border border-border rounded-2xl p-8 space-y-6 spotlight-card">
                <div>
                  <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">{t('about.address')}</h4>
                  <p className="text-foreground font-medium">Qo'qon shahar, Elaton 14-uy</p>
                </div>
                <div className="border-t border-border" />
                <div>
                  <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">{t('about.phone')}</h4>
                  <a href="tel:+998916834194" className="text-foreground font-medium hover:text-primary transition-colors">
                    +998 91 683 41 94
                  </a>
                </div>
                <div className="border-t border-border" />
                <div>
                  <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">{t('about.follow')}</h4>
                  <div className="flex gap-3">
                    <a href="https://www.instagram.com/_little_swan_baby" target="_blank" rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium">
                      @_little_swan_baby
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}

export default function HomePage() {
  return (
    <LanguageProvider>
      <CartProvider>
        <HomePageContent />
      </CartProvider>
    </LanguageProvider>);

}