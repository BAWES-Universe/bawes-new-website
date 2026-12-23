import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import QuestsPageContent from './QuestsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/quests'),
  title: 'Quests',
  description: 'Quests in Universe: a place sets a few stops for its visitors, and your Brick leads you through them. Hosts make a quest by saying it to a Brick. No ranks and no leaderboards.',
  openGraph: {
    title: 'Quests',
    description: 'Quests in Universe: a place sets a few stops for its visitors, and your Brick leads you through them. Hosts make a quest by saying it to a Brick. No ranks and no leaderboards.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Quests',
    description: 'Quests in Universe: a place sets a few stops for its visitors, and your Brick leads you through them. Hosts make a quest by saying it to a Brick. No ranks and no leaderboards.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function QuestsPage() {
  return <QuestsPageContent />
}
