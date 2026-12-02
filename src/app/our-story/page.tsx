import type { Metadata } from 'next';
import OurStoryContent from '@/components/pages/OurStoryContent';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Story — SoulfulI',
  description:
    'Becoming more yourself. SoulfulI began with a simple question: what happens when we stop treating personal growth as something to complete, and start experiencing it as something to live?',
  path: '/our-story',
});

export default function OurStoryPage() {
  return <OurStoryContent />;
}
