import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AboutPageContent from './AboutContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/about'),
  title: 'About BAWES',
  description: 'Meet the distributed team building Universe — a spatial platform where people and AI live, work, and create together.',
  openGraph: {
    title: 'About BAWES',
    description: 'Meet the distributed team building Universe — a spatial platform where people and AI live, work, and create together.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'About BAWES',
    description: 'Meet the distributed team building Universe — a spatial platform where people and AI live, work, and create together.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AboutPage() {
  return <AboutPageContent />
}
