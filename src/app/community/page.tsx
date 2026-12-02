import React from 'react';
import type { Metadata } from 'next';
import CommunityContent from '@/components/pages/CommunityContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Join Our Community | SoulfulI',
  description:
    'Be part of the SoulfulI community for emotional intelligence, holistic wellbeing, experiential workshops, retreats, and meaningful conversations.',
  path: '/community',
});

export default function CommunityPage() {
  return <CommunityContent />;
}
