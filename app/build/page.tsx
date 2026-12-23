import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BuildContent from './BuildContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/build'),
  title: 'Build & Create Features',
  description: 'Maps, map templates, the inline map editor, area zones, the entity editor, the scripting API, teleport, search, and the avatar platform — everything for building worlds.',
  openGraph: {
    title: 'Build & Create Features',
    description: 'Maps, map templates, the inline map editor, area zones, the entity editor, the scripting API, teleport, search, and the avatar platform — everything for building worlds.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Build & Create Features',
    description: 'Maps, map templates, the inline map editor, area zones, the entity editor, the scripting API, teleport, search, and the avatar platform — everything for building worlds.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function Build() {
  return <BuildContent />
}
