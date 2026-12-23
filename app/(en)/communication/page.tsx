import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import CommunicationContent from './CommunicationContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/communication'),
  title: 'Communication Features',
  description: 'Proximity chat, text chat, Matrix federation, megaphone broadcasts, meeting rooms, screen sharing, and more — every way people talk inside Universe.',
  openGraph: {
    title: 'Communication Features',
    description: 'Proximity chat, text chat, Matrix federation, megaphone broadcasts, meeting rooms, screen sharing, and more — every way people talk inside Universe.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Communication Features',
    description: 'Proximity chat, text chat, Matrix federation, megaphone broadcasts, meeting rooms, screen sharing, and more — every way people talk inside Universe.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function Communication() {
  return <CommunicationContent />
}
