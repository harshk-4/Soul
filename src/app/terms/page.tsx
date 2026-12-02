import React from 'react';
import type { Metadata } from 'next';
import TermsContent from '@/components/pages/TermsContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms of Service | SoulfulI',
  description:
    'Terms of Service governing the use of the SoulfulI (SOULFULL Collective LLP) website, EQ Audit, workshops, corporate training, and retreats.',
  path: '/terms',
});

export default function TermsPage() {
  return <TermsContent />;
}
