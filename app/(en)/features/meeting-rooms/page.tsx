import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MeetingRoomsPageContent from './MeetingRoomsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/meeting-rooms'),
  title: 'Meeting Rooms',
  description: 'Designate areas on the map as meeting rooms. Walk in to auto-join, with no invites and no links. Audio and video stream only to those inside.',
  openGraph: {
    title: 'Meeting Rooms',
    description: 'Designate areas on the map as meeting rooms. Walk in to auto-join, with no invites and no links. Audio and video stream only to those inside.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Meeting Rooms',
    description: 'Designate areas on the map as meeting rooms. Walk in to auto-join, with no invites and no links. Audio and video stream only to those inside.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MeetingRoomsPage() {
  return <MeetingRoomsPageContent />
}
