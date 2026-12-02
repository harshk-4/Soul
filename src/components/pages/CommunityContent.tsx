'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/shared/SectionHeading';
import ClosingCTA from '@/components/shared/ClosingCTA';
import Button from '@/components/ui/Button';
import WhatsAppIcon from '@/components/shared/WhatsAppIcon';
import {
  ImageSection,
  ImageEyebrow,
  ImageHeading,
  ImageParagraph,
} from '@/components/shared/ImageSection';
import {
  INSTAGRAM_URL,
  LINKEDIN_URL,
  WHATSAPP_CHANNEL_URL,
} from '@/lib/seo/metadata';
import { getBlurProps } from '@/lib/media/imagePlaceholders';
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

const wayRoutes = [
  { image: '/image/aaron.webp', href: '/eq-audit', isSocialCard: false },
  { image: '/image/grp.jpeg', href: '#social-channels', isSocialCard: true },
  { image: '/image/mount.jpeg', href: '/quiet-bloom', isSocialCard: false },
  { image: '/image/farm.jpeg', href: '/contact', isSocialCard: false },
];

export function CommunityContent() {
  const { t } = useLanguage();
  const c = t.communityPage;

  return (
    <div className="w-full flex flex-col items-center">
      {/* HERO SECTION */}
      <ImageSection
        src="/image/group.jpeg"
        alt={c.hero.imageAlt}
        objectPosition="center 58%"
        overlayVariant="intimate-human"
        enableSubtleZoom={true}
        priority
        className="border-b border-outline-variant/60"
        containerClassName="w-full px-4 sm:px-6 lg:px-16 pt-20 sm:pt-28 lg:pt-40 pb-20 sm:pb-28 lg:pb-40"
      >
        <div className="max-w-[1240px] mx-auto space-y-6 sm:space-y-7 text-white">
          <ImageEyebrow className="text-white">
            {c.hero.eyebrow}
          </ImageEyebrow>

          <ImageHeading as="h1" className="max-w-4xl text-[30px] leading-[36px] sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-[64px]">
            {c.hero.title}
          </ImageHeading>

          <div className="w-16 h-0.5 bg-white/80 rounded-full" aria-hidden="true" />

          <ImageParagraph className="max-w-2xl text-body-md sm:text-body-lg text-white/95 leading-[1.8]">
            {c.hero.subtitle}
          </ImageParagraph>
        </div>
      </ImageSection>

      {/* INTRODUCTION */}
      <section className="w-full bg-surface py-16 sm:py-20 lg:py-28 border-b border-outline-variant/60">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-16 text-center space-y-6 sm:space-y-7">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
            {c.intro.eyebrow}
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl text-primary font-normal leading-tight">
            {c.intro.title}
          </h2>

          <p className="font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            {c.intro.body}
          </p>
        </div>
      </section>

      {/* COMMUNITY WAYS */}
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
            eyebrow={c.ways.eyebrow}
            title={c.ways.title}
            subtitle={c.ways.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.ways.items.map((item, idx) => {
              const meta = wayRoutes[idx] ?? wayRoutes[0];
              return (
                <article
                  key={item.number}
                  className="group overflow-hidden rounded-2xl bg-surface border border-border-alt shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* IMAGE */}
                  <div className="relative h-[280px] overflow-hidden bg-surface-alt">
                    <Image
                      src={meta.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      quality={75}
                      sizes="(max-width: 768px) 92vw, 560px"
                      {...getBlurProps(meta.image)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <span className="absolute left-6 top-5 font-serif text-4xl font-light text-white/80">
                      {item.number}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col gap-5 p-7 lg:p-8">
                    <h3 className="font-serif text-2xl lg:text-3xl text-primary font-normal leading-tight">
                      {item.title}
                    </h3>

                    <div className="h-px w-12 bg-terracotta transition-all duration-500 group-hover:w-24" />

                    <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3">
                      {meta.isSocialCard ? (
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.community.instagramAria}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-alt border border-border-alt text-xs font-sans font-medium text-primary hover:border-primary/60 hover:bg-border-alt/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <Instagram className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                            <span>{c.social.instagram}</span>
                          </a>
                          <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.community.linkedinAria}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-alt border border-border-alt text-xs font-sans font-medium text-primary hover:border-primary/60 hover:bg-border-alt/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <Linkedin className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                            <span>{c.social.linkedin}</span>
                          </a>
                          {WHATSAPP_CHANNEL_URL ? (
                            <a
                              href={WHATSAPP_CHANNEL_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t.community.whatsappAria}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-alt border border-border-alt text-xs font-sans font-medium text-primary hover:border-primary/60 hover:bg-border-alt/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5 text-secondary" />
                              <span>{c.social.whatsapp}</span>
                            </a>
                          ) : (
                            <Link
                              href="/contact?program=community"
                              prefetch={true}
                              aria-label={t.community.whatsappPendingAria}
                              title={t.community.whatsappPendingAria}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-alt border border-border-alt text-xs font-sans font-medium text-primary hover:border-primary/60 hover:bg-border-alt/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5 text-secondary" />
                              <span>{c.social.whatsapp}</span>
                            </Link>
                          )}
                        </div>
                      ) : (
                        <Button
                          href={meta.href}
                          variant="ghost"
                          size="sm"
                        >
                          {item.cta}
                          <ArrowUpRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY STATEMENT */}
      <section className="w-full bg-surface py-16 sm:py-20 lg:py-32 border-b border-outline-variant/60">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-16 text-center space-y-6 sm:space-y-8">
          <Users className="mx-auto h-8 w-8 text-secondary" />

          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-5xl text-primary leading-tight font-normal">
            {c.statement.quote}
          </blockquote>

          <div className="mx-auto h-px w-16 bg-terracotta" />

          <p className="max-w-2xl mx-auto font-sans text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            {c.statement.body}
          </p>
        </div>
      </section>

      {/* SOCIAL CONNECTION */}
      <section id="social-channels" className="w-full bg-surface-alt-gradient py-16 sm:py-20 lg:py-28 border-b border-border-alt scroll-mt-20">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-16 text-center space-y-8 sm:space-y-10">
          <SectionHeading
            align="center"
            eyebrow={c.social.eyebrow}
            title={c.social.title}
            subtitle={c.social.subtitle}
          />

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Button
              href={INSTAGRAM_URL}
              isExternal
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              aria-label={t.community.instagramAria}
            >
              <Instagram className="mr-2 h-4 w-4" />
              {c.social.instagram}
            </Button>

            <Button
              href={LINKEDIN_URL}
              isExternal
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              aria-label={t.community.linkedinAria}
            >
              <Linkedin className="mr-2 h-4 w-4" />
              {c.social.linkedin}
            </Button>

            {WHATSAPP_CHANNEL_URL ? (
              <Button
                href={WHATSAPP_CHANNEL_URL}
                isExternal
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                aria-label={t.community.whatsappAria}
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                {c.social.whatsapp}
              </Button>
            ) : (
              <Button
                href="/contact?program=community"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                aria-label={t.community.whatsappPendingAria}
                title={t.community.whatsappPendingAria}
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                {c.social.whatsapp}
              </Button>
            )}

            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Mail className="mr-2 h-4 w-4" />
              {c.social.contactUs}
            </Button>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <ClosingCTA
        eyebrow={c.closing.eyebrow}
        title={c.closing.title}
        description={c.closing.description}
        primaryCtaText={c.closing.primaryCta}
        primaryCtaHref="/quiet-bloom"
        secondaryCtaText={c.closing.secondaryCta}
        secondaryCtaHref="/what-we-offer"
      />
    </div>
  );
}

export default CommunityContent;
