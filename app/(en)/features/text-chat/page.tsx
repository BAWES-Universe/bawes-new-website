import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import TextChatPageContent from './TextChatContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/text-chat'),
  title: 'Text Chat',
  description: 'Text chat that lives in the world: a proximity chat for the people near you, direct messages and groups, and speech bubbles above players.',
  openGraph: {
    title: 'Text Chat',
    description: 'Text chat that lives in the world: a proximity chat for the people near you, direct messages and groups, and speech bubbles above players.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Text Chat',
    description: 'Text chat that lives in the world: a proximity chat for the people near you, direct messages and groups, and speech bubbles above players.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function TextChatPage() {
  return <TextChatPageContent />
}
