import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotEmotionsPageContent from './BotEmotionsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-emotions'),
  title: 'Brick Emotions',
  description: 'Emotional states that change how Bricks respond. A Brick grows happier, warier or more trusting with each person, based on how their chats go.',
  openGraph: {
    title: 'Brick Emotions',
    description: 'Emotional states that change how Bricks respond. A Brick grows happier, warier or more trusting with each person, based on how their chats go.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Emotions',
    description: 'Emotional states that change how Bricks respond. A Brick grows happier, warier or more trusting with each person, based on how their chats go.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotEmotionsPage() {
  return <BotEmotionsPageContent />
}
