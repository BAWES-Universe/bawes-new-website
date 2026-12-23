import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import TeleportPageContent from './TeleportContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/teleport'),
  title: 'Teleport',
  description: 'Teleport between worlds and rooms via an area property. Set a destination on any zone: walk in and arrive somewhere else.',
  openGraph: {
    title: 'Teleport',
    description: 'Teleport between worlds and rooms via an area property. Set a destination on any zone: walk in and arrive somewhere else.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Teleport',
    description: 'Teleport between worlds and rooms via an area property. Set a destination on any zone: walk in and arrive somewhere else.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function TeleportPage() {
  return <TeleportPageContent />
}
