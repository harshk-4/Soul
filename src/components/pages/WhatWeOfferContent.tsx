'use client';

import React from 'react';
import { offeringsData } from '@/content/offerings';
import SectionHeading from '@/components/shared/SectionHeading';
import OfferingCard from '@/components/shared/OfferingCard';
import ClosingCTA from '@/components/shared/ClosingCTA';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
  ImageParagraph,
} from '@/components/shared/ImageSection';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function WhatWeOfferContent() {
  const { t } = useLanguage();
  const w = t.whatWeOffer;

  return (
    <div className="w-full flex flex-col items-center">
      {/* SECTION 1: HERO */}
      <ImageSection
        src="/image/sky.jpeg"
        alt={w.hero.imageAlt}
        objectPosition="center 52%"
        overlayVariant="directional"
        enableSubtleZoom={true}
        priority
        className="border-b border-outline-variant/60"
        containerClassName="w-full px-4 sm:px-6 lg:px-16 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28 lg:pb-36"
      >
        <div className="max-w-[1240px] mx-auto space-y-6 sm:space-y-7 text-white">
          <ImageEyebrow className="text-white">
            {w.hero.eyebrow}
          </ImageEyebrow>

          <ImageHeading as="h1" className="text-[30px] leading-[36px] sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-[64px] max-w-4xl">
            {w.hero.title}
          </ImageHeading>

          <div className="w-16 h-0.5 bg-white/80 rounded-full" aria-hidden="true" />

          <ImageParagraph className="text-body-md sm:text-body-lg max-w-2xl text-white/95 leading-[1.8]">
            {w.hero.subtitle}
          </ImageParagraph>
        </div>
      </ImageSection>

      {/* SECTION 2: THE SOULFULI ECOSYSTEM */}
      <section className="relative w-full py-16 sm:py-20 lg:py-28 overflow-hidden border-b border-border-alt bg-surface-alt-gradient">
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 space-y-12 sm:space-y-14">
          <SectionHeading
            align="center"
            eyebrow={w.ecosystem.eyebrow}
            title={w.ecosystem.title}
            subtitle={w.ecosystem.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offeringsData.map((offering) => {
              const localized =
                w.ecosystem.items[
                  offering.id as keyof typeof w.ecosystem.items
                ];
              return (
                <OfferingCard
                  key={offering.id}
                  title={localized?.title ?? offering.title}
                  tagline={localized?.tagline ?? offering.tagline}
                  description={localized?.fullDescription ?? offering.fullDescription}
                  href={offering.href}
                  badgeText={localized?.badgeText ?? offering.badgeText}
                  badgeVariant={offering.badgeVariant}
                  imageSrc={offering.imageSrc}
                  imageAlt={localized?.imageAlt ?? offering.imageAlt}
                  features={localized?.outcomes ?? offering.outcomes}
                  ctaText={w.ecosystem.ctaText}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: CLOSING CTA */}
      <ClosingCTA />
    </div>
  );
}

export default WhatWeOfferContent;
