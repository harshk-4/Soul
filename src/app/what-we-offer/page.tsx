import React from 'react';
import type { Metadata } from 'next';
import WhatWeOfferContent from '@/components/pages/WhatWeOfferContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Emotional Intelligence, Wellbeing & Experiences | SoulfulI',
  description:
    'Explore SoulfulI offerings: Experiential Workshops for Schools & Colleges, Corporate Training, the Soulful Intelligence EQ Audit, and Quiet Bloom Retreats.',
  path: '/what-we-offer',
});

export default function WhatWeOfferPage() {
  return <WhatWeOfferContent />;
}
