import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import WokaAvatarsPageContent from './WokaAvatarsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/woka-avatars'),
  title: 'Avatars',
  description: 'Colourful, expressive avatars you make your own, to represent yourself across every world in the universe.',
  openGraph: {
    title: 'Avatars',
    description: 'Colourful, expressive avatars you make your own, to represent yourself across every world in the universe.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Avatars',
    description: 'Colourful, expressive avatars you make your own, to represent yourself across every world in the universe.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function WokaAvatarsPage() {
  return <WokaAvatarsPageContent />
}
