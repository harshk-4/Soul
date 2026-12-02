import React from 'react';
import type { Metadata } from 'next';
import PrivacyContent from '@/components/pages/PrivacyContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy | SoulfulI',
  description:
    'How SoulfulI (SOULFULL Collective LLP) collects, protects, and respects your personal and reflective information.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <PrivacyContent />;
}
