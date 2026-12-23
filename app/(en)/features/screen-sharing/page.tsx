import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ScreenSharingPageContent from './ScreenSharingContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/screen-sharing'),
  title: 'Screen Sharing',
  description: 'Share your screen with everyone in your conversation bubble. No separate app, no link to click, just a button.',
  openGraph: {
    title: 'Screen Sharing',
    description: 'Share your screen with everyone in your conversation bubble. No separate app, no link to click, just a button.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Screen Sharing',
    description: 'Share your screen with everyone in your conversation bubble. No separate app, no link to click, just a button.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ScreenSharingPage() {
  return <ScreenSharingPageContent />
}
