'use client';

import React from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/shared/SectionHeading';
import OrganisationEnquiryForm from '@/components/forms/OrganisationEnquiryForm';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { getBlurProps } from '@/lib/media/imagePlaceholders';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function OrganisationsContent() {
  const { t } = useLanguage();
  const o = t.organisationsPage;

  return (
    <div className="w-full flex flex-col items-center">
      {/* SECTION 1: HERO */}
      <section className="w-full px-4 sm:px-6 lg:px-16 pt-8 sm:pt-12 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 bg-surface border-b border-outline-variant/60">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <Badge variant="sand" dot>
              {o.hero.badge}
            </Badge>
            <div className="space-y-3">
              <h1 className="font-serif text-[30px] sm:text-[40px] lg:text-display-lg leading-[1.12] text-primary tracking-tight font-normal">
                {o.hero.title}
              </h1>
              <p className="font-serif text-lg sm:text-xl lg:text-2xl text-secondary italic font-normal leading-snug">
                {o.hero.subtitleItalic}
              </p>
            </div>
            <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              {o.hero.description}
            </p>
            <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Button href="#consultation" variant="primary" size="lg" className="w-full sm:w-auto rounded-full text-center">
                {o.hero.primaryCta}
              </Button>
              <Button href="#threads" variant="secondary" size="lg" className="w-full sm:w-auto rounded-full text-center">
                {o.hero.secondaryCta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative w-full">
            <div className="max-w-[560px] mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-[0_24px_64px_-16px_rgba(31,42,36,0.18)] border border-border-alt/80 bg-surface-alt group">
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-surface-alt">
                <Image
                  src="/images/corporate-training.jpeg"
                  alt={o.hero.imageAlt}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 92vw, 560px"
                  {...getBlurProps('/images/corporate-training.jpeg')}
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Editorial Caption Strip */}
              <div className="bg-primary px-4 sm:px-5 py-3 sm:py-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-white/80 font-medium">
                    {o.hero.captionEyebrow}
                  </span>
                </div>
                <p className="font-serif text-[15px] sm:text-[16px] text-[#FDFBF7] italic leading-snug">
                  &ldquo;{o.hero.captionQuote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4 CORE COMPETENCIES */}
      <section id="threads" className="w-full py-16 sm:py-20 lg:py-32 bg-surface-alt-gradient border-b border-border-alt scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 space-y-12 sm:space-y-16">
          <SectionHeading
            eyebrow={o.pillars.eyebrow}
            title={o.pillars.title}
            subtitle={o.pillars.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {o.pillars.items.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-surface p-8 rounded-xl border border-border-alt space-y-4 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs uppercase tracking-widest text-secondary font-semibold">
                      {pillar.number} / {pillar.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-headline-md text-primary font-normal">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-border-alt/60 text-xs font-sans text-outline uppercase tracking-wider">
                  {o.pillars.moduleFooter}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PARTNERSHIP FORM */}
      <section id="consultation" className="w-full py-20 lg:py-32 bg-surface scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16">
          <div className="max-w-2xl mx-auto space-y-10">
            <div className="text-center space-y-3">
              <Badge variant="sand" dot>
                {o.formSection.badge}
              </Badge>
              <h2 className="font-serif text-headline-lg lg:text-display-lg text-primary tracking-tight font-normal">
                {o.formSection.title}
              </h2>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                {o.formSection.subtitle}
              </p>
            </div>

            <div className="bg-surface-alt p-6 lg:p-10 rounded-2xl border border-border-alt shadow-sm">
              <OrganisationEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OrganisationsContent;
