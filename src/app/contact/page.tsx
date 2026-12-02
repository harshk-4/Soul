import React from 'react';
import type { Metadata } from 'next';
import ContactContent from '@/components/pages/ContactContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact SoulfulI | SOULFULL Collective LLP',
  description:
    'Contact SoulfulI (SOULFULL Collective LLP) in East of Kailash, New Delhi, India. Reach us by phone, email, or direct message regarding workshops, corporate training, and retreats.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactContent />;
}
