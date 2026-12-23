import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import HowItWorksPageContent from './HowItWorksContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/how-it-works'),
  title: 'How It Works',
  description: 'Universe is composed of universes, worlds, and rooms people move through — not interfaces people click through. Presence and context shape what you can do.',
  openGraph: {
    title: 'How It Works',
    description: 'Universe is composed of universes, worlds, and rooms people move through — not interfaces people click through. Presence and context shape what you can do.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'How It Works',
    description: 'Universe is composed of universes, worlds, and rooms people move through — not interfaces people click through. Presence and context shape what you can do.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function HowItWorksPage() {
  return <HowItWorksPageContent />
}
