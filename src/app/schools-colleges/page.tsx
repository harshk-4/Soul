import React from 'react';
import type { Metadata } from 'next';
import SchoolsCollegesContent from '@/components/pages/SchoolsCollegesContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Emotional Intelligence Workshops for Schools & Colleges | SoulfulI',
  description:
    'Nurturing Emotionally Intelligent Minds through experiential workshops for schools and colleges. SoulfulI brings emotional literacy, self-awareness, and mindful communication into classrooms.',
  path: '/schools-colleges',
});

export default function SchoolsCollegesPage() {
  return <SchoolsCollegesContent />;
}
