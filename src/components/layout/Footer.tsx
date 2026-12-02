'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Linkedin } from 'lucide-react';
import NewsletterForm from '@/components/forms/NewsletterForm';
import WhatsAppIcon from '@/components/shared/WhatsAppIcon';
import {
  INSTAGRAM_URL,
  LINKEDIN_URL,
  OFFICIAL_EMAIL,
  WHATSAPP_CHANNEL_URL,
} from '@/lib/seo/metadata';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-surface-bright pt-16 sm:pt-20 pb-12 border-t border-primary/40 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-surface-bright/15">
          {/* Brand & Dispatch Prompt */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" prefetch={true} className="inline-block">
              <span className="font-serif text-3xl tracking-tight text-surface-bright">
                {t.common.brandName}
              </span>
            </Link>
            <p className="font-serif text-lg sm:text-xl text-surface-container-high leading-relaxed italic max-w-md">
              &ldquo;{t.footer.quote}&rdquo;
            </p>
            <div className="pt-2">
              <span className="font-sans text-xs tracking-widest uppercase text-surface-container-high/70 block mb-3">
                {t.footer.dispatchLabel}
              </span>
              <NewsletterForm />
            </div>

            {/* Official Social Profiles */}
            <div className="pt-2">
              <span className="font-sans text-xs tracking-widest uppercase text-surface-container-high/70 block mb-3">
                {t.footer.followLabel}
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-bright/10 hover:bg-surface-bright/20 border border-surface-bright/20 text-surface-bright text-xs font-sans transition-all duration-200 hover:text-white hover:border-surface-bright/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  aria-label={t.community.instagramAria}
                >
                  <Instagram className="w-4 h-4 text-secondary-fixed transition-transform duration-200 group-hover:scale-110" />
                  <span>{t.footer.instagram}</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-bright/10 hover:bg-surface-bright/20 border border-surface-bright/20 text-surface-bright text-xs font-sans transition-all duration-200 hover:text-white hover:border-surface-bright/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  aria-label={t.community.linkedinAria}
                >
                  <Linkedin className="w-4 h-4 text-secondary-fixed transition-transform duration-200 group-hover:scale-110" />
                  <span>{t.footer.linkedin}</span>
                </a>
                {WHATSAPP_CHANNEL_URL ? (
                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-bright/10 hover:bg-surface-bright/20 border border-surface-bright/20 text-surface-bright text-xs font-sans transition-all duration-200 hover:text-white hover:border-surface-bright/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    aria-label={t.community.whatsappAria}
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366] transition-transform duration-200 group-hover:scale-110" />
                    <span>{t.footer.whatsappChannel}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact?program=community"
                    prefetch={true}
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-bright/10 hover:bg-surface-bright/20 border border-surface-bright/20 text-surface-bright text-xs font-sans transition-all duration-200 hover:text-white hover:border-surface-bright/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    aria-label={t.community.whatsappPendingAria}
                    title={t.community.whatsappPendingAria}
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366] transition-transform duration-200 group-hover:scale-110" />
                    <span>{t.footer.whatsappChannel}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Sitemap Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="space-y-4">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed">
                {t.footer.pathwaysHeading}
              </span>
              <ul className="space-y-2.5 text-sm text-surface-container font-sans">
                <li>
                  <Link href="/eq-audit" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.eqAudit}
                  </Link>
                </li>
                <li>
                  <Link href="/schools-colleges" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.schoolsColleges}
                  </Link>
                </li>
                <li>
                  <Link href="/organisations" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.corporateTraining}
                  </Link>
                </li>
                <li>
                  <Link href="/quiet-bloom" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.quietBloomRetreat}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed">
                {t.footer.sanctuaryHeading}
              </span>
              <ul className="space-y-2.5 text-sm text-surface-container font-sans">
                <li>
                  <Link href="/our-story" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.ourStory}
                  </Link>
                </li>
                <li>
                  <Link href="/what-we-offer" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.whatWeOffer}
                  </Link>
                </li>
                <li>
                  <Link href="/what-makes-us-different" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.beyondTheOrdinary}
                  </Link>
                </li>
                <li>
                  <Link href="/community" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.community}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed">
                {t.footer.correspondenceHeading}
              </span>
              <ul className="space-y-2.5 text-sm text-surface-container font-sans">
                <li>
                  <Link href="/contact" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.contactUs}
                  </Link>
                </li>
                <li>
                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-surface-bright transition-colors group"
                    aria-label={t.footer.followWhatsAppAria}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] transition-transform duration-200 group-hover:scale-110" />
                    <span>{t.footer.followWhatsApp}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="hover:text-surface-bright transition-colors break-all"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                </li>
                <li>
                  <Link href="/privacy" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" prefetch={true} className="hover:text-surface-bright transition-colors">
                    {t.footer.termsOfService}
                  </Link>
                </li>
                <li className="pt-2 text-xs text-surface-container-high/60">
                  {t.footer.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface-container-high/60 font-sans">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="tracking-wide">{t.footer.journeyTagline}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
