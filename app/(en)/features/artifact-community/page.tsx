import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ArtifactCommunityPageContent from './ArtifactCommunityContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/artifact-community'),
  title: 'Artifact Community',
  description: 'Artifact Community in Universe: make an artifact public, feature your best on your own page, organize boards, and discover the apps, pages, documents and drawings other people made.',
  openGraph: {
    title: 'Artifact Community',
    description: 'Artifact Community in Universe: make an artifact public, feature your best on your own page, organize boards, and discover the apps, pages, documents and drawings other people made.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Artifact Community',
    description: 'Artifact Community in Universe: make an artifact public, feature your best on your own page, organize boards, and discover the apps, pages, documents and drawings other people made.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ArtifactCommunityPage() {
  return <ArtifactCommunityPageContent />
}
