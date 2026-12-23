import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AreaZonesPageContent from './AreaZonesContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/area-zones'),
  title: 'Area Zones',
  description: 'Walk into a zone and something happens: open a website, play audio, teleport to another room, start a meeting, or speak from a stage. All set up in the map editor.',
  openGraph: {
    title: 'Area Zones',
    description: 'Walk into a zone and something happens: open a website, play audio, teleport to another room, start a meeting, or speak from a stage. All set up in the map editor.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Area Zones',
    description: 'Walk into a zone and something happens: open a website, play audio, teleport to another room, start a meeting, or speak from a stage. All set up in the map editor.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AreaZonesPage() {
  return <AreaZonesPageContent />
}
