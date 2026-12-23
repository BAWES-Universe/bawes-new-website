import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import OpenSourcePageContent from './OpenSourceContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/open-source'),
  title: 'Open Source',
  description: 'The entire BAWES codebase is open source. Audit every line, contribute pull requests, and follow the work on GitHub.',
  openGraph: {
    title: 'Open Source',
    description: 'The entire BAWES codebase is open source. Audit every line, contribute pull requests, and follow the work on GitHub.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Open Source',
    description: 'The entire BAWES codebase is open source. Audit every line, contribute pull requests, and follow the work on GitHub.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function OpenSourcePage() {
  return <OpenSourcePageContent />
}
