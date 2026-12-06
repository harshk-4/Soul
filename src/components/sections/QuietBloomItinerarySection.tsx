'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Compass,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Feather,
  FileText,
  MapPin,
  Shield,
  Sparkles,
  Sunrise,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { ITINERARY_PDF_OPTIONS } from '@/lib/seo/metadata';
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
  const [isPdfDropdownOpen, setIsPdfDropdownOpen] = useState(false);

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

        {/* 6-DAY VERTICAL EDITORIAL TIMELINE (ALWAYS VISIBLE) */}
        <div className="space-y-8 sm:space-y-10">
          <h3 className="font-serif text-[24px] sm:text-[32px] text-primary font-normal text-center tracking-tight">
            {it.dayWiseHeading}
          </h3>

          <div className="relative space-y-8 lg:space-y-10 lg:pl-12">
            {/* Vertical connecting spine on desktop */}
            <div
              className="hidden lg:block absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-secondary/40 via-[#BDB2CE]/60 to-terracotta/40"
              aria-hidden="true"
            />

            {it.wordDocDays.map((day, dayIndex) => {
              const Icon = dayIcons[dayIndex] ?? Compass;
              const accentClass = dayAccents[dayIndex] ?? dayAccents[0];

              return (
                <article
                  key={day.day}
                  className="relative rounded-2xl bg-surface border border-border-alt p-6 sm:p-8 lg:p-10 shadow-sm transition-shadow duration-300 hover:shadow-md"
                >
                  {/* Timeline node on desktop */}
                  <div
                    className="hidden lg:flex absolute -left-12 top-9 w-10 h-10 rounded-full bg-surface border border-border-alt shadow-sm items-center justify-center text-primary"
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4 text-secondary" />
                  </div>

                  {/* Day Header & Activities */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-2.5">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-sans font-semibold tracking-[0.14em] uppercase ${accentClass}`}
                      >
                        <Icon className="w-3.5 h-3.5 lg:hidden shrink-0" aria-hidden="true" />
                        <span>{day.day}</span>
                      </span>

                      <p className="font-serif text-lg sm:text-xl text-primary font-normal leading-relaxed">
                        {day.activities}
                      </p>
                    </div>

                    <span className="font-serif text-3xl sm:text-4xl font-light text-secondary/40 select-none shrink-0">
                      0{dayIndex + 1}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* FULL ITINERARY PDF DROPDOWN BELOW THE DAY-WISE ITINERARY */}
        <div className="flex flex-col items-center space-y-4">
          <button
            type="button"
            onClick={() => setIsPdfDropdownOpen((prev) => !prev)}
            aria-expanded={isPdfDropdownOpen}
            aria-controls="quiet-bloom-pdf-dropdown"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-primary text-surface-bright hover:bg-primary/90 border border-primary text-xs sm:text-sm font-sans font-semibold tracking-wider shadow-md hover:shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <FileText className="w-4 h-4 text-secondary-fixed shrink-0" aria-hidden="true" />
            <span>{it.viewFullItinerary}</span>
            {isPdfDropdownOpen ? (
              <ChevronUp className="w-4 h-4 text-secondary-fixed shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-secondary-fixed shrink-0" aria-hidden="true" />
            )}
          </button>

          <div
            id="quiet-bloom-pdf-dropdown"
            aria-hidden={!isPdfDropdownOpen}
            className={`w-full max-w-xl grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
              isPdfDropdownOpen
                ? 'grid-rows-[1fr] opacity-100'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden">
              <div className="rounded-2xl bg-surface border border-border-alt shadow-sm p-4 sm:p-5 space-y-2.5">
                {ITINERARY_PDF_OPTIONS.map((option) => (
                  <div
                    key={option.code}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl bg-surface-alt/70 border border-border-alt/80 px-4 py-3"
                  >
                    <a
                      href={option.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-sans text-sm font-medium text-primary hover:text-terracotta transition-colors"
                    >
                      <FileText className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                      <span>{it.pdfDropdown.languages[option.code]}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-secondary/70 shrink-0" aria-hidden="true" />
                    </a>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={option.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border-alt text-xs font-sans font-medium text-primary hover:border-primary transition-colors"
                      >
                        <span>{it.pdfDropdown.viewAction}</span>
                      </a>
                      <a
                        href={option.url}
                        download={option.filename}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-surface-bright text-xs font-sans font-medium hover:bg-primary/90 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{it.pdfDropdown.downloadAction}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
