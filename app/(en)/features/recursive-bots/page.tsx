import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import RecursiveBotsPageContent from './RecursiveBotsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/recursive-bots'),
  title: 'Recursive Bricks',
  description: 'Recursive Bricks in Universe: ask your Brick for a helper and it makes a new Brick with its own job, chat and memory. Or run a team of Bricks in one room, each with its own provider config, behavior, and memory.',
  openGraph: {
    title: 'Recursive Bricks',
    description: 'Recursive Bricks in Universe: ask your Brick for a helper and it makes a new Brick with its own job, chat and memory. Or run a team of Bricks in one room, each with its own provider config, behavior, and memory.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Recursive Bricks',
    description: 'Recursive Bricks in Universe: ask your Brick for a helper and it makes a new Brick with its own job, chat and memory. Or run a team of Bricks in one room, each with its own provider config, behavior, and memory.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function RecursiveBotsPage() {
  return <RecursiveBotsPageContent />
}
