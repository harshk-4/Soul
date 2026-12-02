'use client';

import React from 'react';
import { ourStoryContent } from '@/content/ourStory';
import SectionHeading from '@/components/shared/SectionHeading';
import ClosingCTA from '@/components/shared/ClosingCTA';
import Badge from '@/components/ui/Badge';
import HeroVideo from '@/components/shared/HeroVideo';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
  ImageParagraph,
} from '@/components/shared/ImageSection';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function OurStoryContent() {
  const { t } = useLanguage();
  const s = t.ourStory;

  return (
    <div className="w-full flex flex-col items-center">
      {/* SECTION 1: HERO — ORIGIN */}
      <section className="w-full px-4 sm:px-6 lg:px-16 pt-8 sm:pt-12 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 bg-surface border-b border-outline-variant/60">
        <div className="max-w-[1240px] mx-auto flex flex-col space-y-8 sm:space-y-12">
          <div className="max-w-3xl space-y-4">
            <Badge variant="sage" dot>
              {s.hero.badge}
            </Badge>

            <h1 className="font-serif text-[30px] leading-[36px] sm:text-display-lg-mobile lg:text-display-lg text-primary tracking-tight font-normal">
              {s.hero.title}
            </h1>

            <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
              {s.hero.subtitle}
            </p>
          </div>

          {/* Hero Video */}
          <div className="w-full relative overflow-hidden rounded-2xl bg-surface-alt shadow-[0_24px_64px_-16px_rgba(31,42,36,0.22)] aspect-[16/9] max-h-[580px] border border-border-alt/80 group">
            <HeroVideo
              videoSrc="/video/mount.mp4"
              posterSrc={ourStoryContent.hero.imageSrc}
              alt={s.hero.videoAria}
              imageClassName="transition-transform duration-1000 ease-out group-hover:scale-105"
              priority
            />

            <div className="absolute inset-0 bg-black/15 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent pointer-events-none" />

            {/* Editorial Glass Caption Badge */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto z-10 bg-[#1F2A24]/60 backdrop-blur-md rounded-xl px-3.5 py-2 sm:px-4 sm:py-2.5 border border-white/15 flex items-center gap-2.5 shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#FDFBF7] font-medium">
                {s.hero.imageCaption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE MANIFESTO */}
      <section className="w-full py-16 sm:py-20 lg:py-28 bg-surface-alt-gradient border-b border-border-alt">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
            <span className="font-sans text-xs uppercase tracking-widest text-secondary font-semibold block">
              {s.manifesto.eyebrow}
            </span>

            <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl lg:leading-[48px] text-primary italic font-normal">
              &ldquo;{s.manifesto.quote}&rdquo;
            </blockquote>

            <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
              {s.manifesto.subtext}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: A DEEPER STORY */}
      <ImageSection
        src="/image/33.webp"
        alt={s.deeper.imageAlt}
        objectPosition="center 48%"
        overlayVariant="warm-sunset"
        enableSubtleZoom={true}
        className="border-b border-outline-variant/60 text-white"
        containerClassName="py-16 sm:py-24 lg:py-36"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start text-white">
            <div className="lg:col-span-5 space-y-5 sm:space-y-6 lg:sticky lg:top-32 text-white">
              <ImageEyebrow className="text-white">
                {s.deeper.eyebrow}
              </ImageEyebrow>

              <ImageHeading as="h2" className="text-[28px] sm:text-[38px] lg:text-[46px] lg:leading-[1.12] text-white">
                {s.deeper.headingLine1}
                <br />
                <span className="italic font-normal">{s.deeper.headingLine2}</span>
              </ImageHeading>

              <div className="w-16 h-0.5 bg-white/80 rounded-full" aria-hidden="true" />
            </div>

            <div className="lg:col-span-7 space-y-5 sm:space-y-7 pt-2 lg:pt-3 text-white">
              <p className="font-serif text-lg sm:text-xl lg:text-[21px] leading-[1.65] text-white font-normal italic editorial-shadow max-w-[58ch]">
                {s.deeper.lead}
              </p>

              <ImageParagraph className="text-base sm:text-lg text-white/95 leading-[1.8] max-w-[58ch]">
                {s.deeper.p1}
              </ImageParagraph>

              <ImageParagraph className="text-base sm:text-lg text-white/95 leading-[1.8] max-w-[58ch]">
                {s.deeper.p2}
              </ImageParagraph>

              <ImageParagraph className="text-base sm:text-lg text-white/95 leading-[1.8] max-w-[58ch]">
                {s.deeper.p3}
              </ImageParagraph>
            </div>
          </div>
        </div>
      </ImageSection>

      {/* SECTION 4: THE THREE INQUIRIES */}
      <section className="w-full py-20 lg:py-32 bg-surface-alt-gradient border-b border-border-alt">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 space-y-16">
          <SectionHeading
            eyebrow={s.triad.eyebrow}
            title={s.triad.title}
            subtitle={s.triad.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {s.triad.items.map((inq, idx) => (
              <div
                key={idx}
                className="bg-surface p-8 rounded-xl border border-border-alt space-y-4 shadow-sm"
              >
                <span className="font-serif text-3xl text-secondary select-none font-light">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <h3 className="font-serif text-headline-md text-primary font-normal leading-snug">
                  {inq.title}
                </h3>

                <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                  {inq.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CORE TENETS */}
      <section className="w-full py-20 lg:py-32 bg-surface border-b border-outline-variant/60">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 space-y-16">
          <SectionHeading
            eyebrow={s.tenets.eyebrow}
            title={s.tenets.title}
            subtitle={s.tenets.subtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {s.tenets.items.map((tenet) => (
              <div
                key={tenet.number}
                className="bg-surface-alt p-8 rounded-xl border border-border-alt space-y-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif text-lg text-on-tertiary-fixed-variant font-normal">
                    {tenet.number}
                  </span>

                  <h3 className="font-serif text-headline-sm text-primary font-normal">
                    {tenet.title}
                  </h3>
                </div>

                <p className="font-sans text-body-md text-on-surface-variant leading-relaxed pl-8">
                  {tenet.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLOSING CTA */}
      <ClosingCTA
        eyebrow={s.closing.eyebrow}
        title={s.closing.title}
        description={s.closing.description}
        primaryCtaText={s.closing.primaryCta}
        primaryCtaHref="/eq-audit"
        secondaryCtaText={s.closing.secondaryCta}
        secondaryCtaHref="/what-we-offer"
      />
    </div>
  );
}

export default OurStoryContent;
