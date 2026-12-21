'use client';

import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Arc Browser Split Pattern */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <AppLogo size={32} />
              <span className="font-display text-lg font-semibold text-foreground">MEHR MARKET</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t('hero.shipping')}
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/#catalog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {t('nav.catalog')}
            </Link>
            <Link href="/#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {t('nav.about')}
            </Link>
            <a href="https://www.instagram.com/_little_swan_baby" target="_blank" rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="https://t.me/swan_baby_1" target="_blank" rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Telegram
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © 2026 MEHR MARKET. {t('footer.rights')}.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              {t('footer.terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}