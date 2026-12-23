import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseWorkPageContent from './WorkContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/work'),
  title: 'Universe for Work',
  description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and Bricks.',
  openGraph: {
    title: 'Universe for Work',
    description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and Bricks.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Work',
    description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and Bricks.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseWorkPage() {
  return <UseCaseWorkPageContent />
}
