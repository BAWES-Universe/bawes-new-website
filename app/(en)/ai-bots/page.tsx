import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AiBotsContent from './AiBotsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/ai-bots'),
  title: 'Bricks — AI Residents in Your Universe',
  description: 'Bricks with memory, emotions, tool calling, file parsing, and media generation. Create AI residents that inhabit your universe and interact naturally.',
  openGraph: {
    title: 'Bricks — AI Residents in Your Universe',
    description: 'Bricks with memory, emotions, tool calling, file parsing, and media generation. Create AI residents that inhabit your universe and interact naturally.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Bricks — AI Residents in Your Universe',
    description: 'Bricks with memory, emotions, tool calling, file parsing, and media generation. Create AI residents that inhabit your universe and interact naturally.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AiBotsPage() {
  return <AiBotsContent />
}
