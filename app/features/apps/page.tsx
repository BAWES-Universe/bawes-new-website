import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AppsPageContent from './AppsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/apps'),
  title: 'Apps',
  description: 'Apps in Universe: connect email, calendar, GitHub and 2,100+ more to your Bricks. You choose what each one does right away and what it asks first.',
  openGraph: {
    title: 'Apps',
    description: 'Apps in Universe: connect email, calendar, GitHub and 2,100+ more to your Bricks. You choose what each one does right away and what it asks first.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Apps',
    description: 'Apps in Universe: connect email, calendar, GitHub and 2,100+ more to your Bricks. You choose what each one does right away and what it asks first.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AppsPage() {
  return <AppsPageContent />
}
