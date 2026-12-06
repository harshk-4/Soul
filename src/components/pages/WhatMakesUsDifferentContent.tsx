'use client';

import React from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/shared/SectionHeading';
import ClosingCTA from '@/components/shared/ClosingCTA';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
  ImageParagraph,
} from '@/components/shared/ImageSection';
import { getBlurProps } from '@/lib/media/imagePlaceholders';
import { useLanguage } from '@/components/providers/LanguageProvider';

const differentiatorImages = [
  '/image/1.webp',
  '/image/phili.webp',
  '/image/2.webp',
  '/image/grp.jpeg',
  '/image/farm.jpeg',
  '/image/33.webp',
  '/image/group.jpeg',
];

export function WhatMakesUsDifferentContent() {
  const { t } = useLanguage();
  const d = t.whatMakesUsDifferent;

  return (
    <div className="w-full flex flex-col items-center">
      {/* HERO SECTION */}
      <ImageSection
        src="/images/buddha-forest.webp"
        alt={d.hero.imageAlt}
        objectPosition="center 45%"
        overlayVariant="directional"
        enableSubtleZoom={true}
        priority
        className="border-b border-outline-variant/60"
        containerClassName="w-full px-4 sm:px-6 lg:px-16 pt-20 sm:pt-28 lg:pt-40 pb-20 sm:pb-28 lg:pb-40"
      >
        <div className="max-w-[1240px] mx-auto space-y-6 sm:space-y-7 text-white">
          <ImageEyebrow className="text-white">
            {d.hero.eyebrow}
          </ImageEyebrow>

          <div className="space-y-3 sm:space-y-4">
            <ImageHeading as="h1" className="max-w-5xl text-[30px] leading-[36px] sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-[64px]">
              {d.hero.title}
            </ImageHeading>
            <p className="font-serif text-lg sm:text-2xl lg:text-3xl text-white/90 italic font-normal max-w-4xl leading-snug editorial-shadow">
              {d.hero.subtitleItalic}
            </p>
          </div>

          <div className="w-16 h-0.5 bg-white/80 rounded-full" aria-hidden="true" />

          <ImageParagraph className="max-w-3xl text-body-md sm:text-body-lg text-white/95 leading-[1.8]">
            {d.hero.description}
          </ImageParagraph>
        </div>
      </ImageSection>

      {/* INTRODUCTION */}
      <section className="w-full bg-surface py-16 sm:py-20 lg:py-28 border-b border-outline-variant/60">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-16 text-center space-y-6">
          <p className="font-serif text-xl sm:text-2xl lg:text-4xl leading-relaxed text-primary font-normal">
            {d.intro.lead}
          </p>

          <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            {d.intro.body}
          </p>
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="relative w-full overflow-hidden bg-surface-alt-gradient py-16 sm:py-20 lg:py-32 border-b border-border-alt">
        <Image
          src="/images/m1.webp"
          alt=""
          fill
          loading="lazy"
          quality={45}
          sizes="(max-width: 768px) 100vw, 1080px"
          className="object-cover object-center opacity-[0.06] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 space-y-12 sm:space-y-16">
          <SectionHeading
            align="center"
            eyebrow={d.differentiators.eyebrow}
            title={d.differentiators.title}
            subtitle={d.differentiators.subtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {d.differentiators.items.map((item, idx) => {
              const image = differentiatorImages[idx] ?? '/image/1.webp';
              return (
                <article
                  key={item.number}
                  className="group overflow-hidden rounded-2xl bg-surface border border-border-alt shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* IMAGE */}
                  <div className="relative h-[280px] overflow-hidden bg-surface-alt">
                    <Image
                      src={image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      quality={75}
                      sizes="(max-width: 768px) 92vw, 380px"
                      {...getBlurProps(image)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <span className="absolute top-5 left-5 font-serif text-4xl font-light text-white/80">
                      {item.number}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 sm:p-7 lg:p-8 space-y-4 sm:space-y-5">
                    <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-primary font-normal leading-tight">
                      {item.title}
                    </h3>

                    <div className="h-px w-12 bg-terracotta transition-all duration-500 group-hover:w-24" />

                    <p className="font-sans text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING MESSAGE */}
      <section className="w-full bg-surface py-20 lg:py-28 border-b border-outline-variant/60">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-16 text-center space-y-6">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
            {d.closingMessage.eyebrow}
          </span>

          <h2 className="font-serif text-3xl lg:text-5xl text-primary font-normal leading-tight">
            {d.closingMessage.title}
          </h2>

          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            {d.closingMessage.body}
          </p>
        </div>
      </section>

      {/* CTA */}
      <ClosingCTA
        eyebrow={d.closing.eyebrow}
        title={d.closing.title}
        description={d.closing.description}
        primaryCtaText={d.closing.primaryCta}
        primaryCtaHref="/eq-audit"
        secondaryCtaText={d.closing.secondaryCta}
        secondaryCtaHref="/our-story"
      />
    </div>
  );
}

export default WhatMakesUsDifferentContent;
