import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotProviderConfigPageContent from './BotProviderConfigContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-provider-config'),
  title: 'Brick Provider Config',
  description: 'Choose which AI model powers each Brick: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a Brick’s brain takes a few taps, no code.',
  openGraph: {
    title: 'Brick Provider Config',
    description: 'Choose which AI model powers each Brick: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a Brick’s brain takes a few taps, no code.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Provider Config',
    description: 'Choose which AI model powers each Brick: OpenAI, Claude, Gemini, or open-source models on your own computer. Changing a Brick’s brain takes a few taps, no code.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotProviderConfigPage() {
  return <BotProviderConfigPageContent />
}
