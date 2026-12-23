import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import WorkContent from './WorkContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/work'),
  title: 'Work With Universe',
  description: 'Discover and connect powerful components to enhance your Universe experience — Bricks, maps, communication, and platform tools.',
  openGraph: {
    title: 'Work With Universe',
    description: 'Discover and connect powerful components to enhance your Universe experience — Bricks, maps, communication, and platform tools.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Work With Universe',
    description: 'Discover and connect powerful components to enhance your Universe experience — Bricks, maps, communication, and platform tools.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function Work() {
  return <WorkContent />
}
