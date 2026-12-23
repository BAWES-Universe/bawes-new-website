import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MapEditorPageContent from './MapEditorContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/map-editor'),
  title: 'Inline Map Editor',
  description: 'Live map editing tools in the browser. Add areas, place objects, and see changes instantly, with no reload needed. A direct feedback loop for creators.',
  openGraph: {
    title: 'Inline Map Editor',
    description: 'Live map editing tools in the browser. Add areas, place objects, and see changes instantly, with no reload needed. A direct feedback loop for creators.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Inline Map Editor',
    description: 'Live map editing tools in the browser. Add areas, place objects, and see changes instantly, with no reload needed. A direct feedback loop for creators.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MapEditorPage() {
  return <MapEditorPageContent />
}
