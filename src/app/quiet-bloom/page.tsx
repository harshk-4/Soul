import React from 'react';
import type { Metadata } from 'next';
import QuietBloomContent from '@/components/pages/QuietBloomContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Quiet Bloom Retreat – February 2027 | SoulfulI',
  description:
    'A thoughtfully designed Himalayan retreat from 12 February – 17 February 2027 in Dharamshala, Himachal Pradesh, India, for those seeking space to pause, reconnect and return with greater clarity.',
  path: '/quiet-bloom',
});

export default function QuietBloomPage() {
  return <QuietBloomContent />;
}
