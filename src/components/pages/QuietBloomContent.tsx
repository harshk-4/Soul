'use client';

import React from 'react';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import QuietBloomRegistrationForm from '@/components/forms/QuietBloomRegistrationForm';
import QuietBloomWhatsAppSection from '@/components/sections/QuietBloomWhatsAppSection';
import QuietBloomItinerarySection from '@/components/sections/QuietBloomItinerarySection';
import { Feather, Clock, MapPin, Users, Calendar, ArrowDown, Check, X } from 'lucide-react';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
} from '@/components/shared/ImageSection';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function QuietBloomContent() {
  const { t } = useLanguage();
  const q = t.quietBloomPage;
  const highlightIcons = [MapPin, Users, Clock, Feather];
  const resortPhotos = [
    '/images/quiet-bloom/resort1.jpeg',
    '/images/quiet-bloom/resort2.jpeg',
    '/images/quiet-bloom/resort3.jpeg',
    '/images/quiet-bloom/resort4.jpeg',
    '/images/quiet-bloom/resort5.jpeg',
    '/images/quiet-bloom/resort6.jpeg',
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {/* SECTION 1: CINEMATIC PANORAMIC HERO */}
      <ImageSection
        src="/image/mount.jpeg"
        alt={q.hero.imageAlt}
        objectPosition="center 45%"
        overlayVariant="mountain-dawn"
        enableSubtleZoom={true}
        blendEdges={true}
        priority
        className="min-h-[85vh] sm:min-h-[90vh] flex items-end justify-start -mt-20 pt-20 sm:pt-24"
        containerClassName="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 pb-16 sm:pb-20 lg:pb-28 pt-28 sm:pt-36"
      >
        <div className="max-w-3xl space-y-5 sm:space-y-6 text-white">
          <ImageEyebrow className="text-white">
            {q.hero.eyebrow}
          </ImageEyebrow>

          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl sm:rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-sans font-medium text-[#FDFBF7] shadow-sm">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-tertiary-fixed shrink-0" aria-hidden="true" />
            <span>{q.hero.datesPill}</span>
          </div>

          <ImageHeading as="h1" className="text-[32px] leading-[38px] sm:text-[48px] sm:leading-[54px] lg:text-[66px] lg:leading-[74px]">
            {q.hero.title}
          </ImageHeading>

          <p className="font-serif text-lg sm:text-quote-lg text-white font-normal max-w-xl leading-relaxed italic editorial-shadow">
            {q.hero.subtitle}
          </p>

            <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Button href="#apply" variant="ivory" size="lg" className="w-full sm:w-auto rounded-full shadow-xl hover:shadow-2xl transition-all text-center">
                {q.hero.registerCta}
              </Button>
              <Button href="#itinerary" variant="whiteOutline" size="lg" className="w-full sm:w-auto rounded-full text-center">
                {t.quietBloomItinerary.seeFullItinerary}
              </Button>
            </div>
        </div>
      </ImageSection>

      {/* SECTION 1.5: FEBRUARY 2027 RETREAT ANNOUNCEMENT */}
      <section
        aria-labelledby="retreat-announcement-heading"
        className="w-full py-12 sm:py-16 lg:py-24 bg-surface-alt-gradient border-b border-border-alt"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="rounded-2xl bg-surface border border-border-alt shadow-sm p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <Badge variant="terracotta" dot>
                {q.announcement.badge}
              </Badge>

              <h2
                id="retreat-announcement-heading"
                className="font-serif text-[26px] sm:text-[34px] lg:text-display-md text-primary font-normal leading-tight"
              >
                {q.announcement.title}
              </h2>

              <div className="inline-flex items-center gap-2.5 rounded-xl bg-surface-alt border border-border-alt px-3.5 py-2.5 sm:px-4 sm:py-3 text-primary font-sans text-xs sm:text-base font-semibold">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-secondary shrink-0" aria-hidden="true" />
                <span>{q.announcement.datesLabel}</span>
              </div>

              <p className="font-sans text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed max-w-2xl">
                {q.announcement.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {q.themes.map((theme) => (
                  <span
                    key={theme}
                    className="inline-flex items-center rounded-full bg-surface-alt border border-border-alt px-3.5 py-1.5 text-xs sm:text-sm font-sans font-medium text-primary"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-alt rounded-xl border border-border-alt p-5 sm:p-6 lg:p-8 space-y-5">
              <div className="space-y-1.5">
                <span className="font-sans text-xs uppercase tracking-[0.16em] text-secondary font-semibold block">
                  {q.announcement.boxEyebrow}
                </span>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {q.announcement.boxDescription}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button href="#apply" variant="terracotta" size="lg" className="w-full rounded-full justify-center gap-2">
                  <span>{q.announcement.registerCta}</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE INVITATION & PROVOCATION */}
      <section id="experience" className="w-full py-16 sm:py-20 lg:py-32 bg-surface border-b border-outline-variant/60 scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <Badge variant="terracotta" dot>
                {q.sanctuary.badge}
              </Badge>
              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-display-lg text-primary tracking-tight font-normal leading-tight">
                {q.sanctuary.title}
              </h2>
              <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
                {q.sanctuary.description}
              </p>

              {/* Official SoulfulI & PGA Partner Logos */}
              <div className="pt-2 space-y-3">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-secondary font-semibold block">
                  {q.sanctuary.partnersLabel}
                </span>
                <div className="inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-2xl bg-surface-alt border border-border-alt px-5 py-3.5 shadow-xs">
                  <Image
                    src="/images/soulfulli-logo.png"
                    alt="SoulfulI"
                    width={140}
                    height={70}
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                  <span className="h-7 w-px bg-border-alt" aria-hidden="true" />
                  <Image
                    src="/images/logos/pga-logo.jpeg"
                    alt="PGA — Retreat Venue Partner"
                    width={120}
                    height={70}
                    className="h-9 sm:h-10 w-auto object-contain rounded"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {q.sanctuary.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx] ?? MapPin;
                  return (
                    <div key={item.title} className="p-5 sm:p-6 rounded-xl bg-surface-alt border border-border-alt space-y-2">
                      <Icon className="w-5 h-5 text-secondary" />
                      <h3 className="font-serif text-lg text-primary">{item.title}</h3>
                      <p className="font-sans text-xs text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* WHAT'S INCLUDED, WHAT'S NOT INCLUDED & A RETREAT FOR YOU IF */}
          <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-outline-variant/50 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 sm:p-6 rounded-xl bg-surface-alt border border-border-alt space-y-4">
              <h3 className="font-serif text-xl text-primary">{q.included.heading}</h3>
              <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-on-surface">
                {q.included.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 border-t border-border-alt font-sans text-xs text-on-surface-variant">
                {q.included.internationalNote}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-surface-alt border border-border-alt space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-primary">{q.notIncluded.heading}</h3>
                <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-on-surface">
                  {q.notIncluded.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pt-2 border-t border-border-alt font-sans text-xs font-medium text-primary">
                {q.notIncluded.importantNote}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-surface-alt border border-border-alt space-y-4">
              <h3 className="font-serif text-xl text-primary">{q.forYouIf.heading}</h3>
              <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-on-surface">
                {q.forYouIf.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Feather className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ACTUAL RESORT PHOTOGRAPHS GALLERY */}
          <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-outline-variant/50 space-y-8 sm:space-y-10">
            <div className="max-w-2xl space-y-2">
              <span className="font-sans text-xs uppercase tracking-[0.18em] text-secondary font-semibold block">
                {q.sanctuary.galleryEyebrow}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal">
                {q.sanctuary.galleryTitle}
              </h3>
              <p className="font-sans text-body-sm sm:text-body-md text-on-surface-variant">
                {q.sanctuary.gallerySubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {resortPhotos.map((src, idx) => (
                <div
                  key={src}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-alt bg-surface-alt shadow-sm"
                >
                  <Image
                    src={src}
                    alt={q.sanctuary.galleryAlts[idx] ?? 'Quiet Bloom Retreat Dharamshala'}
                    fill
                    loading="lazy"
                    quality={80}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL 6-DAY ITINERARY */}
      <QuietBloomItinerarySection />

      {/* SECTION 4: APPLICATION & INQUIRY FORM */}
      <section id="apply" className="w-full py-16 sm:py-20 lg:py-32 bg-surface scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="max-w-3xl mx-auto space-y-8 sm:space-y-10">
            <div className="text-center space-y-3">
              <Badge variant="terracotta" dot>
                {q.apply.badge}
              </Badge>
              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-display-lg text-primary tracking-tight font-normal">
                {q.apply.title}
              </h2>
              <p className="font-sans text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                {q.apply.description}
              </p>
            </div>

            <div className="w-full bg-surface-alt rounded-2xl border border-border-alt shadow-sm p-6 sm:p-8 lg:p-10">
              <QuietBloomRegistrationForm />
            </div>

            <div className="rounded-2xl bg-surface-alt border border-border-alt p-6 sm:p-8 text-center space-y-3">
              <h3 className="font-serif text-2xl text-primary">{q.finalCta.heading}</h3>
              <p className="font-serif text-lg text-terracotta italic">{q.finalCta.subheading}</p>
              <div className="space-y-1 font-sans text-xs sm:text-sm text-on-surface-variant">
                <p>{q.finalCta.learnMore}</p>
                <p>{q.finalCta.whatsapp} | {q.finalCta.email}</p>
                <p className="italic pt-1">{q.finalCta.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: STAY CONNECTED — WHATSAPP CHANNEL */}
      <QuietBloomWhatsAppSection />
    </div>
  );
}

export default QuietBloomContent;
