import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseEventsPageContent from './EventsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/events'),
  title: 'Universe for Events',
  description: 'Conferences, concerts, meetups, and all-hands: broadcast live across the universe with stage and audience zones, sponsor halls, and networking.',
  openGraph: {
    title: 'Universe for Events',
    description: 'Conferences, concerts, meetups, and all-hands: broadcast live across the universe with stage and audience zones, sponsor halls, and networking.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Events',
    description: 'Conferences, concerts, meetups, and all-hands: broadcast live across the universe with stage and audience zones, sponsor halls, and networking.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseEventsPage() {
  return <UseCaseEventsPageContent />
}
