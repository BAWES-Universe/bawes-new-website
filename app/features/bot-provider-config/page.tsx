import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotProviderConfigPageContent from './BotProviderConfigContent'

export const metadata: Metadata = {
  title: 'Bot Provider Config',
  description: 'Choose which AI model powers each bot: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a bot brain takes a few taps, no code.',
  openGraph: {
    title: 'Bot Provider Config',
    description: 'Choose which AI model powers each bot: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a bot brain takes a few taps, no code.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Bot Provider Config',
    description: 'Choose which AI model powers each bot: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a bot brain takes a few taps, no code.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotProviderConfigPage() {
  return <BotProviderConfigPageContent />
}
