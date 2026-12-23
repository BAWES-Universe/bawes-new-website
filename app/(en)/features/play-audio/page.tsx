import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import PlayAudioPageContent from './PlayAudioContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/play-audio'),
  title: 'Play Audio',
  description: 'Configure areas to trigger audio files when someone walks in: entrance music, announcement chimes, or ambient atmosphere with distance-based volume.',
  openGraph: {
    title: 'Play Audio',
    description: 'Configure areas to trigger audio files when someone walks in: entrance music, announcement chimes, or ambient atmosphere with distance-based volume.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Play Audio',
    description: 'Configure areas to trigger audio files when someone walks in: entrance music, announcement chimes, or ambient atmosphere with distance-based volume.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function PlayAudioPage() {
  return <PlayAudioPageContent />
}
