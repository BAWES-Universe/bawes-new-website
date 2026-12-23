import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import SearchablePageContent from './SearchableContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/searchable'),
  title: 'Searchable',
  description: 'Make areas and entities discoverable. Tag any zone or object as searchable so users can find it on the map and walk straight to it.',
  openGraph: {
    title: 'Searchable',
    description: 'Make areas and entities discoverable. Tag any zone or object as searchable so users can find it on the map and walk straight to it.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Searchable',
    description: 'Make areas and entities discoverable. Tag any zone or object as searchable so users can find it on the map and walk straight to it.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function SearchablePage() {
  return <SearchablePageContent />
}
