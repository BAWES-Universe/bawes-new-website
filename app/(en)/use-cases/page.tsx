import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCasesPageContent from './UseCasesContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases'),
  title: 'Use Cases',
  description: 'Universe adapts to what you are building — work, school, community, market, and commerce. Pick your path and see what is possible.',
  openGraph: {
    title: 'Use Cases',
    description: 'Universe adapts to what you are building — work, school, community, market, and commerce. Pick your path and see what is possible.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Use Cases',
    description: 'Universe adapts to what you are building — work, school, community, market, and commerce. Pick your path and see what is possible.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCasesPage() {
  return <UseCasesPageContent />
}
