import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import LegalPageContent from './LegalContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/legal'),
  title: 'Legal',
  description: 'Privacy policy, terms of service, and fair usage for BAWES Universe, in plain words.',
  openGraph: {
    title: 'Legal',
    description: 'Privacy policy, terms of service, and fair usage for BAWES Universe, in plain words.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Legal',
    description: 'Privacy policy, terms of service, and fair usage for BAWES Universe, in plain words.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function LegalPage() {
  return <LegalPageContent />
}
