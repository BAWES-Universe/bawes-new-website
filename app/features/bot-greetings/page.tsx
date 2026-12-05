import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotGreetingsPageContent from './BotGreetingsContent'

export const metadata: Metadata = {
  title: 'Bot Greetings',
  description: 'Greeting messages when someone approaches a bot, written fresh each time from its personality. Make your bots welcoming, helpful, or delightfully mysterious.',
  openGraph: {
    title: 'Bot Greetings',
    description: 'Greeting messages when someone approaches a bot, written fresh each time from its personality. Make your bots welcoming, helpful, or delightfully mysterious.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Bot Greetings',
    description: 'Greeting messages when someone approaches a bot, written fresh each time from its personality. Make your bots welcoming, helpful, or delightfully mysterious.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotGreetingsPage() {
  return <BotGreetingsPageContent />
}
