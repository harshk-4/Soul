import React from 'react';
import type { Metadata } from 'next';
import WhatMakesUsDifferentContent from '@/components/pages/WhatMakesUsDifferentContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Beyond the Ordinary – The SoulfulI Approach',
  description:
    'Explore how SoulfulI goes beyond the ordinary by integrating emotional intelligence, holistic wellbeing, mindfulness, lived experience, and Indian wisdom into conscious living.',
  path: '/what-makes-us-different',
});

export default function WhatMakesUsDifferentPage() {
  return <WhatMakesUsDifferentContent />;
}
