'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
  ImageParagraph,
} from '@/components/shared/ImageSection';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface ClosingCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  bgImage?: string;
  bgImageAlt?: string;
  className?: string;
}

export function ClosingCTA({
  eyebrow,
  title,
  description,
  primaryCtaText,
  primaryCtaHref = '/eq-audit',
  secondaryCtaText,
  secondaryCtaHref = '/our-story',
  bgImage,
  bgImageAlt = '',
  className,
}: ClosingCTAProps) {
  const { t } = useLanguage();
  const resolvedEyebrow = eyebrow ?? t.shared.closingCta.eyebrow;
  const resolvedTitle = title ?? t.shared.closingCta.title;
  const resolvedDescription = description ?? t.shared.closingCta.description;
  const resolvedPrimaryText =
    primaryCtaText ?? t.shared.closingCta.primaryCtaText;
  const resolvedSecondaryText =
    secondaryCtaText ?? t.shared.closingCta.secondaryCtaText;

  if (bgImage) {
    return (
      <ImageSection
        src={bgImage}
        alt={bgImageAlt}
        overlayVariant="center"
        className={cn('border-t border-border-alt', className)}
        containerClassName="py-20 lg:py-28"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 text-center text-white">
          <div className="max-w-2xl mx-auto space-y-6 flex flex-col items-center text-white">
            <ImageEyebrow>{resolvedEyebrow}</ImageEyebrow>
            <ImageHeading as="h2" className="text-headline-lg lg:text-display-lg leading-[1.15]">
              {resolvedTitle}
            </ImageHeading>
            <ImageParagraph className="mx-auto text-center">
              {resolvedDescription}
            </ImageParagraph>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
              <Button href={primaryCtaHref} variant="ivory" size="lg" className="w-full sm:w-auto rounded-full">
                {resolvedPrimaryText}
              </Button>
              {resolvedSecondaryText && secondaryCtaHref && (
                <Button href={secondaryCtaHref} variant="whiteOutline" size="lg" className="w-full sm:w-auto rounded-full">
                  {resolvedSecondaryText}
                </Button>
              )}
            </div>
          </div>
        </div>
      </ImageSection>
    );
  }

  return (
    <section className={cn('w-full py-20 lg:py-28 bg-surface-alt-gradient border-t border-border-alt', className)}>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <span className="font-sans text-label-sm uppercase tracking-widest text-secondary font-semibold block">
            {resolvedEyebrow}
          </span>
          <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-display-lg text-primary tracking-tight font-normal leading-[1.15]">
            {resolvedTitle}
          </h2>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            {resolvedDescription}
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
            <Button href={primaryCtaHref} variant="primary" size="lg" className="w-full sm:w-auto rounded-full">
              {resolvedPrimaryText}
            </Button>
            {resolvedSecondaryText && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="secondary" size="lg" className="w-full sm:w-auto rounded-full">
                {resolvedSecondaryText}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClosingCTA;
