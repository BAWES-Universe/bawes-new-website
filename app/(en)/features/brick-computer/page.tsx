import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BrickComputerPageContent from './BrickComputerContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/brick-computer'),
  title: 'A Computer for Your Brick',
  description: 'A computer for your Brick in Universe: your AI companion works real websites and real files for you, while you watch live and take over to pay, submit or fix something.',
  openGraph: {
    title: 'A Computer for Your Brick',
    description: 'A computer for your Brick in Universe: your AI companion works real websites and real files for you, while you watch live and take over to pay, submit or fix something.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'A Computer for Your Brick',
    description: 'A computer for your Brick in Universe: your AI companion works real websites and real files for you, while you watch live and take over to pay, submit or fix something.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BrickComputerPage() {
  return <BrickComputerPageContent />
}
