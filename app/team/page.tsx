import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import TeamPageContent from './TeamContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/team'),
  title: 'The Team',
  description: 'Meet the distributed team building Universe — a small team with a big vision for open, AI-powered collaboration in shared spaces.',
  openGraph: {
    title: 'The Team',
    description: 'Meet the distributed team building Universe — a small team with a big vision for open, AI-powered collaboration in shared spaces.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'The Team',
    description: 'Meet the distributed team building Universe — a small team with a big vision for open, AI-powered collaboration in shared spaces.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function TeamPage() {
  return <TeamPageContent />
}
