'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function NotFound() {
  const { t } = useLanguage();
  const nf = t.system.notFound;

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center bg-surface px-6 py-24 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
          {nf.eyebrow}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-primary font-normal leading-tight">
          {nf.heading}
        </h1>
        <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
          {nf.description}
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Button href="/" variant="primary" size="lg" className="rounded-full">
            {nf.returnHome}
          </Button>
          <Button href="/what-we-offer" variant="secondary" size="lg" className="rounded-full">
            {nf.exploreOfferings}
          </Button>
        </div>
      </div>
    </div>
  );
}
