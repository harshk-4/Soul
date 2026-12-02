'use client';

import React from 'react';
import Badge from '@/components/ui/Badge';
import { OFFICIAL_EMAIL } from '@/lib/seo/metadata';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function PrivacyContent() {
  const { t } = useLanguage();
  const p = t.privacyPage;

  return (
    <div className="w-full bg-surface px-4 sm:px-6 lg:px-16 pt-8 sm:pt-12 lg:pt-20 pb-16 sm:pb-24">
      <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
        <Badge variant="sand" dot>
          {p.badge}
        </Badge>
        <h1 className="font-serif text-[28px] sm:text-[38px] lg:text-display-lg leading-[1.12] text-primary tracking-tight font-normal">
          {p.title}
        </h1>
        <p className="font-sans text-xs text-secondary uppercase tracking-wider">
          {p.lastUpdated}
        </p>

        <div className="space-y-6 font-sans text-body-md text-on-surface-variant leading-relaxed pt-6 border-t border-outline-variant/60">
          {p.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-serif text-headline-sm text-primary font-normal">
                {section.heading}
              </h2>
              {'bullets' in section && section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.label}>
                      <strong>{bullet.label}</strong> {bullet.text}
                    </li>
                  ))}
                </ul>
              )}
              {'paragraphs' in section &&
                section.paragraphs &&
                section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>
                    {paragraph}
                    {'hasEmail' in section && section.hasEmail && (
                      <>
                        {' '}
                        <a
                          href={`mailto:${OFFICIAL_EMAIL}`}
                          className="text-on-tertiary-fixed-variant underline break-all"
                        >
                          {OFFICIAL_EMAIL}
                        </a>
                        .
                      </>
                    )}
                  </p>
                ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PrivacyContent;
