'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { CartProvider, useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { getProductById, getRelatedProducts, products } from '@/data/products';

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '1';
  const { t, language } = useLanguage();
  const { addItem } = useCart();

  const product = getProductById(id);
  const relatedProducts = getRelatedProducts(id, 3);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addedToCart, setAddedToCart] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const productImages = product ? [
    product.image,
    'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=600&q=80',
  ] : [];

  useEffect(() => {
    const stored = localStorage.getItem('littleswan_favorites');
    if (stored) { try { setFavorites(JSON.parse(stored)); } catch {} }
  }, []);

  useEffect(() => {
    localStorage.setItem('littleswan_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>('.spotlight-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Product not found</p>
          <Link href="/" className="text-primary hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  const getProductName = () => {
    if (language === 'ru') return product.name_ru;
    if (language === 'en') return product.name_en;
    return product.name_uz;
  };

  const getSeasonName = () => {
    if (language === 'ru') return product.season_ru;
    if (language === 'en') return product.season_en;
    return product.season_uz;
  };

  const getDescription = () => {
    if (language === 'ru') return product.description_ru;
    if (language === 'en') return product.description_en;
    return product.description_uz;
  };

  const getRelatedName = (p: typeof products[0]) => {
    if (language === 'ru') return p.name_ru;
    if (language === 'en') return p.name_en;
    return p.name_uz;
  };

  const isFavorite = favorites.includes(product.id);

  const toggleFavorite = () => {
    setFavorites(prev => {
      const next = prev.includes(product.id)
        ? prev.filter(f => f !== product.id)
        : [...prev, product.id];
      showToast(prev.includes(product.id) ? t('product.removed_favorites') : t('product.added_favorites'));
      return next;
    });
  };

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    addItem({
      id: product.id,
      name_uz: product.name_uz,
      name_ru: product.name_ru,
      name_en: product.name_en,
      price: product.price,
      image: product.image,
      size: selectedSize || product.sizes[0],
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    showToast(t('catalog.added'));
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        favoritesCount={favorites.length}
        onFavoritesClick={() => {}}
      />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-foreground text-background px-5 py-3 rounded-full text-sm font-medium shadow-lg animate-in">
          {toast}
        </div>
      )}

      <main className="pt-20 sm:pt-24">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">{t('nav.home')}</Link>
            <Icon name="ChevronRightIcon" size={12} />
            <Link href="/#catalog" className="hover:text-foreground transition-colors">{t('nav.catalog')}</Link>
            <Icon name="ChevronRightIcon" size={12} />
            <span className="text-foreground font-medium line-clamp-1">{getProductName()}</span>
          </nav>
        </div>

        {/* Product Main */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">

            {/* Image Gallery */}
            <div className="lg:col-span-7">
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary mb-4">
                <AppImage
                  src={productImages[activeImage]}
                  alt={`${getProductName()} — premium baby clothing, soft pastel tones, clean studio photography`}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Nav arrows */}
                <button
                  onClick={() => setActiveImage(prev => Math.max(0, prev - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Icon name="ChevronLeftIcon" size={18} />
                </button>
                <button
                  onClick={() => setActiveImage(prev => Math.min(productImages.length - 1, prev + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Icon name="ChevronRightIcon" size={18} />
                </button>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-3">
                {productImages.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}>
                    <AppImage src={img} alt={`Product view ${i + 1}`} width={80} height={80} className="object-cover w-full h-full" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-5 space-y-6">
              {/* Season badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/40 text-foreground text-xs font-semibold rounded-full border border-accent">
                <Icon name="SunIcon" size={12} />
                {t('product.season')}: {getSeasonName()}
              </span>

              {/* Name */}
              <h1 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-foreground leading-tight">
                {getProductName()}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-semibold text-foreground italic">
                  {product.price.toLocaleString()}
                </span>
                <span className="text-muted-foreground font-medium">UZS</span>
              </div>

              {/* Free Shipping Banner */}
              <div className="flex items-center gap-3 bg-accent/30 border border-accent rounded-xl px-4 py-3">
                <Icon name="TruckIcon" size={20} className="text-primary flex-shrink-0" />
                <span className="text-sm font-semibold text-foreground">{t('product.free_shipping')}</span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">{getDescription()}</p>

              {/* Size Selector */}
              {product.sizes.length > 0 && (
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-3">
                    {t('product.size')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button key={size} onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-xl border-2 text-sm font-semibold transition-all ${
                          selectedSize === size
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border bg-card text-foreground hover:border-primary'
                        }`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button onClick={handleAddToCart}
                  className={`flex-1 py-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                    addedToCart
                      ? 'bg-green-100 text-green-700 border-2 border-green-200' :'bg-foreground text-background hover:bg-primary hover:text-primary-foreground'
                  }`}>
                  {addedToCart ? t('catalog.added') : t('product.add_cart')}
                </button>
                <button onClick={toggleFavorite}
                  className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all ${
                    isFavorite
                      ? 'border-primary bg-primary/10 text-primary' :'border-border bg-card text-muted-foreground hover:border-primary hover:text-primary'
                  }`}>
                  <Icon name="HeartIcon" size={20} variant={isFavorite ? 'solid' : 'outline'} />
                </button>
              </div>

              {/* Checkout CTA */}
              <Link href="/checkout"
                className="block w-full py-4 rounded-xl border-2 border-foreground text-foreground text-center font-bold text-sm hover:bg-foreground hover:text-background transition-all">
                {t('checkout.place_order')} →
              </Link>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
          <h2 className="font-display text-2xl sm:text-3xl font-light mb-8">{t('product.reviews')}</h2>
          {/* Star rating display */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => (
                <Icon key={s} name="StarIcon" size={20} className="text-border" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">0.0</span>
            <span className="text-muted-foreground text-sm">(0 {t('product.reviews').toLowerCase()})</span>
          </div>
          <div className="bg-secondary/50 rounded-2xl p-8 text-center">
            <Icon name="ChatBubbleLeftEllipsisIcon" size={32} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">{t('product.no_reviews')}</p>
          </div>
        </div>

        {/* Related Products */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
          <h2 className="font-display text-2xl sm:text-3xl font-light mb-8">{t('product.related')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <Link key={p.id} href={`/product-detail?id=${p.id}`}
                className="group spotlight-card bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all animate-on-scroll">
                <div className="aspect-square overflow-hidden relative">
                  <AppImage
                    src={p.image}
                    alt={`${getRelatedName(p)} — baby clothing product photo`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-foreground text-sm mb-1 line-clamp-1">{getRelatedName(p)}</p>
                  <p className="text-primary font-bold">{p.price.toLocaleString()} UZS</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ProductDetailFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Suspense fallback={<ProductDetailFallback />}>
          <ProductDetailContent />
        </Suspense>
      </CartProvider>
    </LanguageProvider>
  );
}