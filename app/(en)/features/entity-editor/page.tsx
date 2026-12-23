import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import EntityEditorPageContent from './EntityEditorContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/entity-editor'),
  title: 'Entity Editor',
  description: 'Place and configure interactive objects on maps. Click an object to open a website, play a sound, or start an interaction.',
  openGraph: {
    title: 'Entity Editor',
    description: 'Place and configure interactive objects on maps. Click an object to open a website, play a sound, or start an interaction.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Entity Editor',
    description: 'Place and configure interactive objects on maps. Click an object to open a website, play a sound, or start an interaction.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function EntityEditorPage() {
  return <EntityEditorPageContent />
}
