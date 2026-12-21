'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { useLanguage, Language } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';

interface HeaderProps {
  onFavoritesClick?: () => void;
  favoritesCount?: number;
}

export default function Header({ onFavoritesClick, favoritesCount = 0 }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      window.addEventListener('scroll', () => setMobileOpen(false), { once: true });
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      const results = products.filter(p =>
        p.name_uz.toLowerCase().includes(q) ||
        p.name_ru.toLowerCase().includes(q) ||
        p.name_en.toLowerCase().includes(q)
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const getProductName = (p: typeof products[0]) => {
    if (language === 'ru') return p.name_ru;
    if (language === 'en') return p.name_en;
    return p.name_uz;
  };

  const langs: { code: Language; label: string }[] = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border' : 'bg-background/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <AppLogo size={36} />
              <span className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight hidden sm:block">
                MEHR MARKET
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { href: '/', label: t('nav.home') },
                { href: '/#catalog', label: t('nav.catalog') },
                { href: '/#about', label: t('nav.about') },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  className="nav-link-underline text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher */}
              <div className="hidden sm:flex items-center gap-1 bg-secondary rounded-full px-2 py-1">
                {langs.map(({ code, label }) => (
                  <button key={code} onClick={() => setLanguage(code)}
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full transition-all ${
                      language === code
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}>
                    {label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                  aria-label="Search">
                  <Icon name="MagnifyingGlassIcon" size={20} />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-12 w-72 sm:w-80 bg-card border border-border rounded-xl shadow-lg p-3 z-50">
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder={t('nav.search')}
                      className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {searchResults.length > 0 && (
                      <div className="mt-2 space-y-1 max-h-48 overflow-y-auto">
                        {searchResults.map(p => (
                          <Link key={p.id} href={`/product-detail?id=${p.id}`}
                            onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary transition-colors">
                            <img src={p.image} alt={getProductName(p)}
                              className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <p className="text-sm font-medium text-foreground line-clamp-1">{getProductName(p)}</p>
                              <p className="text-xs text-muted-foreground">{p.price.toLocaleString()} UZS</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Favorites */}
              {onFavoritesClick && (
                <button onClick={onFavoritesClick}
                  className="relative p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                  aria-label={t('nav.favorites')}>
                  <Icon name="HeartIcon" size={20} />
                  {favoritesCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                      {favoritesCount}
                    </span>
                  )}
                </button>
              )}

              {/* Cart */}
              <Link href="/checkout"
                className="relative p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                aria-label={t('nav.cart')}>
                <Icon name="ShoppingBagIcon" size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu */}
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full hover:bg-secondary transition-colors"
                aria-label="Menu">
                <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border px-4 py-6 space-y-4">
            {[
              { href: '/', label: t('nav.home') },
              { href: '/#catalog', label: t('nav.catalog') },
              { href: '/#about', label: t('nav.about') },
            ].map(link => (
              <Link key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium text-foreground py-2 border-b border-border">
                {link.label}
              </Link>
            ))}
            {/* Mobile Language */}
            <div className="flex items-center gap-2 pt-2">
              {langs.map(({ code, label }) => (
                <button key={code} onClick={() => { setLanguage(code); setMobileOpen(false); }}
                  className={`text-sm font-semibold px-3 py-1.5 rounded-full transition-all ${
                    language === code ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}