import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotEditorPageContent from './BotEditorContent'

export const metadata: Metadata = {
  title: 'Bot Editor',
  description: "A visual, no-code editor for your whole bot: behavior, personality, voice, tools, appearance and permissions, in one place.",
  openGraph: {
    title: 'Bot Editor',
    description: "A visual, no-code editor for your whole bot: behavior, personality, voice, tools, appearance and permissions, in one place.",
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Bot Editor',
    description: "A visual, no-code editor for your whole bot: behavior, personality, voice, tools, appearance and permissions, in one place.",
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotEditorPage() {
  return <BotEditorPageContent />
}
