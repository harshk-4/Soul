'use client';

import React from 'react';
import {
  ArrowRight,
  Calendar,
  Compass,
  Clock,
  Eye,
  Feather,
  FileText,
  MapPin,
  Shield,
  Sparkles,
  Sunrise,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { ITINERARY_PDF_URL } from '@/lib/seo/metadata';
import { useLanguage } from '@/components/providers/LanguageProvider';

const dayIcons = [Compass, Eye, Sparkles, Shield, Feather, Sunrise];

const dayAccents = [
  'bg-secondary-container/45 text-primary border-secondary/25',
  'bg-[#EFEBF4] text-[#453C57] border-[#DDD5E8]',
  'bg-surface-alt text-primary border-border-alt',
  'bg-secondary-container/45 text-primary border-secondary/25',
  'bg-[#EFEBF4] text-[#453C57] border-[#DDD5E8]',
  'bg-tertiary-fixed/40 text-primary border-tertiary/25',
];

export function QuietBloomItinerarySection() {
  const { t } = useLanguage();
  const it = t.quietBloomItinerary;

  return (
    <section
      id="itinerary"
      aria-labelledby="quiet-bloom-itinerary-heading"
      className="w-full py-16 sm:py-20 lg:py-28 bg-surface-alt-gradient border-b border-border-alt scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-16 space-y-14 sm:space-y-16 lg:space-y-20">
        {/* ITINERARY HEADER */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <Badge variant="sage" dot>
            {it.badge}
          </Badge>

          <h2
            id="quiet-bloom-itinerary-heading"
            className="font-serif text-[28px] sm:text-[38px] lg:text-display-md text-primary font-normal leading-tight tracking-tight"
          >
            {it.title}
          </h2>

          {/* Retreat Meta Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-alt text-xs sm:text-sm font-sans font-medium text-primary shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-terracotta shrink-0" aria-hidden="true" />
              <span>{it.dates}</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-alt text-xs sm:text-sm font-sans font-medium text-primary shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>{it.location}</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-alt text-xs sm:text-sm font-sans font-medium text-primary shadow-xs">
              <Clock className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>{it.duration}</span>
            </span>
          </div>

          <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            {it.intro}
          </p>
        </div>

        {/* THE JOURNEY: 6-STAGE PROGRESSION */}
        <div className="rounded-2xl bg-surface border border-border-alt p-6 sm:p-8 lg:p-10 shadow-sm space-y-6 text-center">
          <span className="font-sans text-xs uppercase tracking-[0.18em] text-secondary font-semibold block">
            {it.journey.eyebrow}
          </span>

          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            aria-label={it.journey.stages.join(' → ')}
          >
            {it.journey.stages.map((stage, index) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-alt border border-border-alt text-xs sm:text-sm font-sans font-semibold tracking-[0.1em] text-primary">
                  <span className="font-serif text-xs text-secondary font-normal">
                    0{index + 1}
                  </span>
                  <span>{stage}</span>
                </span>
                {index < it.journey.stages.length - 1 && (
                  <ArrowRight
                    className="w-3.5 h-3.5 text-secondary/70 shrink-0 hidden sm:inline-block"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            {it.journey.supportingMessage}
          </p>
        </div>

        {/* 6-DAY VERTICAL EDITORIAL TIMELINE */}
        <div className="relative space-y-8 lg:space-y-10 lg:pl-12">
          {/* Vertical connecting spine on desktop */}
          <div
            className="hidden lg:block absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-secondary/40 via-[#BDB2CE]/60 to-terracotta/40"
            aria-hidden="true"
          />

          {it.days.map((day, dayIndex) => {
            const Icon = dayIcons[dayIndex] ?? Compass;
            const accentClass = dayAccents[dayIndex] ?? dayAccents[0];

            return (
              <article
                key={day.dayNumber}
                className="relative rounded-2xl bg-surface border border-border-alt p-6 sm:p-8 lg:p-10 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                {/* Timeline node on desktop */}
                <div
                  className="hidden lg:flex absolute -left-12 top-9 w-10 h-10 rounded-full bg-surface border border-border-alt shadow-sm items-center justify-center text-primary"
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4 text-secondary" />
                </div>

                {/* Day Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-border-alt/80">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-sans font-semibold tracking-[0.14em] uppercase ${accentClass}`}
                      >
                        <Icon className="w-3.5 h-3.5 lg:hidden shrink-0" aria-hidden="true" />
                        <span>
                          {day.dayNumber} | {day.stage}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl lg:text-[28px] text-primary font-normal leading-snug">
                      {day.theme}
                    </h3>
                  </div>

                  <span className="font-serif text-3xl sm:text-4xl font-light text-secondary/40 select-none shrink-0">
                    0{dayIndex + 1}
                  </span>
                </div>

                {/* Activity Categories Grid */}
                <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  {day.categories.map((category) => (
                    <div
                      key={category.title}
                      className="rounded-xl bg-surface-alt/65 border border-border-alt/70 p-5 space-y-3"
                    >
                      <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary border-b border-border-alt/60 pb-2">
                        {category.title}
                      </h4>

                      <ul className="space-y-2.5 text-sm font-sans text-on-surface-variant leading-relaxed">
                        {category.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-2.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-terracotta/70 mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-on-surface">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* OFFICIAL ITINERARY PDF DOWNLOAD */}
        <div className="flex justify-center pt-2">
          <a
            href={ITINERARY_PDF_URL}
            download="Quiet_Bloom_Full_6_Day_Itinerary.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-primary text-surface-bright hover:bg-primary/90 border border-primary text-xs sm:text-sm font-sans font-semibold tracking-wider shadow-md hover:shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <FileText className="w-4 h-4 text-secondary-fixed shrink-0" aria-hidden="true" />
            <span>{it.downloadItineraryPdf}</span>
          </a>
        </div>

        {/* QUESTIONS TO CARRY */}
        <div className="rounded-2xl bg-[#F4F0F6]/70 border border-[#DFD8E8] p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="text-center space-y-2">
            <span className="font-sans text-xs uppercase tracking-[0.18em] text-[#5A506B] font-semibold block">
              {it.questionsSection.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {it.questionsSection.questions.map((question, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-surface/95 border border-border-alt p-6 sm:p-7 flex items-start gap-4 shadow-xs"
              >
                <span className="font-serif text-xl text-[#7D6E94] font-normal shrink-0">
                  0{idx + 1}
                </span>
                <p className="font-serif text-lg sm:text-xl text-primary italic leading-relaxed">
                  &ldquo;{question}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuietBloomItinerarySection;
