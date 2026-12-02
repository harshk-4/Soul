'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { Menu, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import { useLanguage } from '@/components/providers/LanguageProvider';

const MobileNav = dynamic(() => import('@/components/layout/MobileNav'), {
  ssr: false,
});

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const navLinks = [
    { href: '/our-story', label: t.nav.ourStory },
    { href: '/what-we-offer', label: t.nav.whatWeOffer },
    { href: '/what-makes-us-different', label: t.nav.beyondTheOrdinary },
    { href: '/community', label: t.nav.joinOurCommunity },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-surface/95 backdrop-blur-md border-b border-outline-variant/80 shadow-[0_1px_8px_rgba(31,42,36,0.04)]'
            : 'bg-surface/90 backdrop-blur-sm border-b border-outline-variant/50'
        )}
      >
        <div className="h-16 sm:h-20 max-w-[1240px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          <div className="flex items-center gap-4 xl:gap-8 min-w-0">
            <Link
              href="/"
              prefetch={true}
              aria-label={t.nav.homeAria}
              className="group inline-flex items-center shrink-0 max-w-[96px] min-[375px]:max-w-[110px] sm:max-w-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
            >
              <Image
                src="/images/soulfulli-logo.png"
                alt="SoulfulI — Emotional Intelligence & Holistic Wellbeing"
                width={379}
                height={191}
                priority
                quality={95}
                sizes="(max-width: 640px) 105px, (max-width: 1024px) 120px, 130px"
                className="h-8 min-[375px]:h-9 sm:h-12 lg:h-[52px] w-auto max-w-[96px] min-[375px]:max-w-[105px] sm:max-w-none object-contain transition-opacity duration-200 group-hover:opacity-90"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13.5px] xl:text-[15px] font-sans font-medium text-on-surface-variant whitespace-nowrap">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    className={cn(
                      'transition-colors relative py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary',
                      isActive
                        ? "text-primary font-semibold after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[1.5px] after:bg-tertiary"
                        : 'hover:text-primary'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
            <Button
              href="/eq-audit"
              variant="primary"
              className="rounded-full px-2.5 sm:px-4 xl:px-5 py-1.5 sm:py-2 text-[11px] sm:text-[13px] tracking-wide whitespace-nowrap"
            >
              <span className="hidden min-[390px]:inline">{t.nav.takeThePrefix}</span>
              <span>{t.nav.eqAuditShort}</span>
            </Button>

            <Link
              href="/contact"
              prefetch={true}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-full border border-primary/25 text-primary text-[13px] font-sans font-medium hover:border-primary hover:bg-primary/5 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={t.nav.contactUs}
            >
              <Phone className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>{t.nav.contactUs}</span>
            </Link>

            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 text-on-surface-variant hover:text-primary rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              aria-label={t.nav.openMenuAria}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <MobileNav
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Header;
