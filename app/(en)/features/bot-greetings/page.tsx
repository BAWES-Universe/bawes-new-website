import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotGreetingsPageContent from './BotGreetingsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-greetings'),
  title: 'Brick Greetings',
  description: 'Greeting messages when someone approaches a Brick, written fresh each time from its personality. Make your Bricks welcoming, helpful, or delightfully mysterious.',
  openGraph: {
    title: 'Brick Greetings',
    description: 'Greeting messages when someone approaches a Brick, written fresh each time from its personality. Make your Bricks welcoming, helpful, or delightfully mysterious.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Greetings',
    description: 'Greeting messages when someone approaches a Brick, written fresh each time from its personality. Make your Bricks welcoming, helpful, or delightfully mysterious.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotGreetingsPage() {
  return <BotGreetingsPageContent />
}
