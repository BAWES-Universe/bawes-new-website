import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import LockDiscussPageContent from './LockDiscussContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/lock-discuss'),
  title: 'Lock & Discuss',
  description: 'Lock your conversation bubble to prevent others from joining. When you need a private conversation in a crowded room, just lock the bubble.',
  openGraph: {
    title: 'Lock & Discuss',
    description: 'Lock your conversation bubble to prevent others from joining. When you need a private conversation in a crowded room, just lock the bubble.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Lock & Discuss',
    description: 'Lock your conversation bubble to prevent others from joining. When you need a private conversation in a crowded room, just lock the bubble.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function LockDiscussPage() {
  return <LockDiscussPageContent />
}
