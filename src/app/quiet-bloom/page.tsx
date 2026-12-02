import React from 'react';
import type { Metadata } from 'next';
import QuietBloomContent from '@/components/pages/QuietBloomContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Quiet Bloom Retreat – February 2027 | SoulfulI',
  description:
    'Join SoulfulI’s Quiet Bloom Retreat from 12 February – 17 February, 2027 in Dharamshala, Himachal Pradesh. Download the official brochure and register for our Himalayan gathering.',
  path: '/quiet-bloom',
});

export default function QuietBloomPage() {
  return <QuietBloomContent />;
}
