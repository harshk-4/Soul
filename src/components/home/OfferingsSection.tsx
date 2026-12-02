'use client';

import React from 'react';
import { offeringsData } from '@/content/offerings';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { getBlurProps } from '@/lib/media/imagePlaceholders';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function OfferingsSection() {
  const { t } = useLanguage();

  const homepageOfferingIds = [
    'schools-colleges',
    'organisations',
    'eq-audit',
    'quiet-bloom',
  ] as const;

  const homepageOfferings = homepageOfferingIds
    .map((id) => offeringsData.find((item) => item.id === id))
    .filter((item): item is (typeof offeringsData)[number] => Boolean(item));

  if (!homepageOfferings.length) return null;

  return (
    <section className="w-full bg-surface border-b border-outline-variant/60">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 py-16 lg:py-24">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl space-y-4">
            <Badge variant="sage" dot>
              {t.offerings.badge}
            </Badge>

            <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-display-md text-primary font-normal leading-tight">
              {t.offerings.heading}
            </h2>

            <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
              {t.offerings.subtitle}
            </p>
          </div>

          <span className="text-xs tracking-[0.2em] uppercase text-on-surface-variant">
            {t.offerings.tagline}
          </span>
        </div>

        {/* OFFERING SELECTOR CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {homepageOfferings.map((item, index) => {
            const localizedItem =
              t.offerings.items[
                item.id as keyof typeof t.offerings.items
              ];
            const title = localizedItem?.title ?? item.title;
            const tagline = localizedItem?.tagline ?? item.tagline;
            const imageAlt = localizedItem?.imageAlt ?? item.imageAlt;

            return (
              <Link
                key={item.id}
                href={item.href}
                prefetch={true}
                className="
                  group relative overflow-hidden text-left
                  min-h-[275px] rounded-3xl border
                  border-outline-variant/60
                  transition-all duration-500 ease-out
                  hover:border-primary/60
                  hover:shadow-xl
                  hover:scale-[1.02]
                "
              >
                {/* Card Image */}
                <Image
                  src={item.imageSrc}
                  alt={imageAlt}
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 285px"
                  {...getBlurProps(item.imageSrc)}
                  className="
                    absolute inset-0 w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-110
                  "
                />

                {/* Overlay */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t from-[#1F2A24]/95 via-[#1F2A24]/65 to-[#1F2A24]/30
                    group-hover:from-[#1F2A24]/95 group-hover:via-[#1F2A24]/50 group-hover:to-[#1F2A24]/20
                    transition-all duration-500
                  "
                />

                {/* Card Content */}
                <div
                  className="
                    relative z-10 flex flex-col justify-between
                    min-h-[275px] p-5 text-white
                  "
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest font-mono text-[#FDFBF7]/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span
                      className="
                        text-[11px] font-sans tracking-wider uppercase border border-white/20 bg-white/10 backdrop-blur-sm
                        rounded-full px-3 py-1 text-[#FDFBF7]
                      "
                    >
                      {t.offerings.exploreBadge}
                    </span>
                  </div>

                  <div className="mt-10">
                    <h3 className="font-serif text-[21px] leading-snug text-[#FDFBF7] editorial-shadow-subtle">
                      {title}
                    </h3>

                    <p
                      className="
                        mt-2.5 text-sm text-[#FDFBF7]/85
                        leading-relaxed
                      "
                    >
                      {tagline}
                    </p>

                    {/* Direct Page Navigation */}
                    <div
                      className="
                        mt-6 text-xs tracking-wide font-medium text-tertiary-fixed
                        transition-transform duration-300
                        group-hover:translate-x-1 flex items-center gap-1
                      "
                    >
                      <span>{t.offerings.viewPathway}</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* TRAINING & DEVELOPMENT */}
        <div className="mt-10 max-w-4xl space-y-5">
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            {t.offerings.bottomParagraph}
          </p>

          <Button
            href="/what-we-offer"
            variant="secondary"
            size="lg"
            className="rounded-full"
          >
            {t.offerings.cta}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
