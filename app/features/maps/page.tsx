import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MapsPageContent from './MapsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/maps'),
  title: 'Maps',
  description: 'Maps are the structural foundation of the BAWES Universe. Organize them into universes, worlds and rooms, and build your own pixel-art maps in Tiled.',
  openGraph: {
    title: 'Maps',
    description: 'Maps are the structural foundation of the BAWES Universe. Organize them into universes, worlds and rooms, and build your own pixel-art maps in Tiled.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Maps',
    description: 'Maps are the structural foundation of the BAWES Universe. Organize them into universes, worlds and rooms, and build your own pixel-art maps in Tiled.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MapsPage() {
  return <MapsPageContent />
}
