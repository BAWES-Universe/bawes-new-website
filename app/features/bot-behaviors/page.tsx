import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BotBehaviorsPageContent from './BotBehaviorsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-behaviors'),
  title: 'Brick Behaviors',
  description: "Bricks do not just wait for commands. They wander, walk a route, lead, guide, introduce, and respond to summons: active participants in your universe.",
  openGraph: {
    title: 'Brick Behaviors',
    description: "Bricks do not just wait for commands. They wander, walk a route, lead, guide, introduce, and respond to summons: active participants in your universe.",
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Behaviors',
    description: "Bricks do not just wait for commands. They wander, walk a route, lead, guide, introduce, and respond to summons: active participants in your universe.",
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotBehaviorsPage() {
  return <BotBehaviorsPageContent />
}
