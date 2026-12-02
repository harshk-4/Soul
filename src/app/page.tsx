import React from 'react';
import type { Metadata } from 'next';
import HomePageContent from '@/components/home/HomePageContent';
import {
  createPageMetadata,
  HOMEPAGE_TITLE,
  HOMEPAGE_DESCRIPTION,
} from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: HOMEPAGE_TITLE,
  description: HOMEPAGE_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  return <HomePageContent />;
}
