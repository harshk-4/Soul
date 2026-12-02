'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();

  const navLinks = [
    { href: '/our-story', label: t.nav.ourStory },
    { href: '/what-we-offer', label: t.nav.whatWeOffer },
    { href: '/what-makes-us-different', label: t.nav.beyondTheOrdinary },
    { href: '/schools-colleges', label: t.nav.schoolsColleges },
    { href: '/organisations', label: t.nav.corporateTraining },
    { href: '/quiet-bloom', label: t.nav.quietBloomRetreat },
    { href: '/community', label: t.nav.joinOurCommunity },
    { href: '/contact', label: t.nav.contactUs },
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.mobileNavAria}
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-primary/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-surface p-6 shadow-2xl border-l border-outline-variant overflow-y-auto">
        <div className="min-h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-outline-variant/60">
              <Link
                href="/"
                prefetch={true}
                onClick={onClose}
                aria-label={t.nav.homeAria}
                className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              >
                <Image
                  src="/images/soulfulli-logo.png"
                  alt="SoulfulI — Emotional Intelligence & Holistic Wellbeing"
                  width={379}
                  height={191}
                  quality={95}
                  sizes="120px"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-primary rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={t.nav.closeMenuAria}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col space-y-3.5" aria-label={t.nav.mobileMenuAria}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onClick={onClose}
                    className={cn(
                      'text-base sm:text-lg font-sans transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded',
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-on-surface-variant hover:text-primary'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-outline-variant/60 space-y-3 mt-6">
            <Button
              href="/eq-audit"
              variant="primary"
              className="w-full rounded-full py-3 text-sm"
              onClick={onClose}
            >
              {t.nav.takeEqAudit}
            </Button>
            <p className="text-center text-xs text-outline pt-2">
              {t.nav.mobileTagline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;
