import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotAvatarsPageContent from './BotAvatarsContent'

export const metadata: Metadata = {
  title: 'Bot Avatars',
  description: 'Give each AI bot a visual appearance. A bot wears an avatar like everyone else, so it looks like it belongs in your world, as a helper or a mascot.',
  openGraph: {
    title: 'Bot Avatars',
    description: 'Give each AI bot a visual appearance. A bot wears an avatar like everyone else, so it looks like it belongs in your world, as a helper or a mascot.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Bot Avatars',
    description: 'Give each AI bot a visual appearance. A bot wears an avatar like everyone else, so it looks like it belongs in your world, as a helper or a mascot.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotAvatarsPage() {
  return <BotAvatarsPageContent />
}
