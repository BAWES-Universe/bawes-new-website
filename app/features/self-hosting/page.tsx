import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import SelfHostingPageContent from './SelfHostingContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/self-hosting'),
  title: 'Self-Hosting',
  description: 'Self-host the entire BAWES Universe stack on your own infrastructure with Docker Compose. Full control over your data, privacy, and performance.',
  openGraph: {
    title: 'Self-Hosting',
    description: 'Self-host the entire BAWES Universe stack on your own infrastructure with Docker Compose. Full control over your data, privacy, and performance.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Self-Hosting',
    description: 'Self-host the entire BAWES Universe stack on your own infrastructure with Docker Compose. Full control over your data, privacy, and performance.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function SelfHostingPage() {
  return <SelfHostingPageContent />
}
