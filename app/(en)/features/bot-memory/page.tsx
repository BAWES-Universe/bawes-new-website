import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotMemoryPageContent from './BotMemoryContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-memory'),
  title: 'Brick Memory',
  description: 'Persistent conversation memory lets Bricks remember past interactions, user preferences, and important context across sessions.',
  openGraph: {
    title: 'Brick Memory',
    description: 'Persistent conversation memory lets Bricks remember past interactions, user preferences, and important context across sessions.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Memory',
    description: 'Persistent conversation memory lets Bricks remember past interactions, user preferences, and important context across sessions.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotMemoryPage() {
  return <BotMemoryPageContent />
}
