import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BrickPageContent from './BrickContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/brick'),
  title: 'Brick',
  description: 'Brick is your own AI companion in Universe. Chat with it or call it, connect your Apps, give it goals, a computer and a memory, and bring it along into any room.',
  openGraph: {
    title: 'Brick',
    description: 'Brick is your own AI companion in Universe. Chat with it or call it, connect your Apps, give it goals, a computer and a memory, and bring it along into any room.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick',
    description: 'Brick is your own AI companion in Universe. Chat with it or call it, connect your Apps, give it goals, a computer and a memory, and bring it along into any room.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BrickPage() {
  return <BrickPageContent />
}
