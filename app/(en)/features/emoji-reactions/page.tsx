import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import EmojiReactionsPageContent from './EmojiReactionsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/emoji-reactions'),
  title: 'Emoji Reactions',
  description: 'Quick emoji reactions that appear above your avatar. Laugh, cheer, wave, or acknowledge — without interrupting the conversation.',
  openGraph: {
    title: 'Emoji Reactions',
    description: 'Quick emoji reactions that appear above your avatar. Laugh, cheer, wave, or acknowledge — without interrupting the conversation.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Emoji Reactions',
    description: 'Quick emoji reactions that appear above your avatar. Laugh, cheer, wave, or acknowledge — without interrupting the conversation.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function EmojiReactionsPage() {
  return <EmojiReactionsPageContent />
}
