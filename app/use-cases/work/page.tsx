import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseWorkPageContent from './WorkContent'

export const metadata: Metadata = {
  title: 'Universe for Work',
  description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and AI bots.',
  openGraph: {
    title: 'Universe for Work',
    description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and AI bots.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Work',
    description: 'Replace endless Slack threads and Zoom links with a spatial office. Walk into a room, see who is there, and start working with proximity chat, meeting rooms and AI bots.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseWorkPage() {
  return <UseCaseWorkPageContent />
}
