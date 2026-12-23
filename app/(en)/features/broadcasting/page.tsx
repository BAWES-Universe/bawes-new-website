import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BroadcastingPageContent from './BroadcastingContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/broadcasting'),
  title: 'Broadcasting',
  description: 'Reach everyone at once: send a message, a voice note, or stream live audio and video across the entire universe. For virtual summits, concerts, and all-hands.',
  openGraph: {
    title: 'Broadcasting',
    description: 'Reach everyone at once: send a message, a voice note, or stream live audio and video across the entire universe. For virtual summits, concerts, and all-hands.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Broadcasting',
    description: 'Reach everyone at once: send a message, a voice note, or stream live audio and video across the entire universe. For virtual summits, concerts, and all-hands.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BroadcastingPage() {
  return <BroadcastingPageContent />
}
