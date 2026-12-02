import React from 'react';
import type { Metadata } from 'next';
import OrganisationsContent from '@/components/pages/OrganisationsContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Corporate Emotional Intelligence Training | SoulfulI',
  description:
    'Corporate emotional intelligence training and conscious leadership programs by SoulfulI. Strengthen self-awareness, team wellbeing, and intentional workplace communication.',
  path: '/organisations',
  imagePath: '/images/og-soulfuli.png',
});

export default function OrganisationsPage() {
  return <OrganisationsContent />;
}
