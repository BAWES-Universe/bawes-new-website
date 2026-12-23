import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ArtifactsPageContent from './ArtifactsContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/artifacts'),
  title: 'Artifacts',
  description: 'Artifacts in Universe: ask an AI resident for a page, a mini app, a document or a drawing. Every change is kept as a version, and you choose who can open it, share it by link or publish it.',
  openGraph: {
    title: 'Artifacts',
    description: 'Artifacts in Universe: ask an AI resident for a page, a mini app, a document or a drawing. Every change is kept as a version, and you choose who can open it, share it by link or publish it.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Artifacts',
    description: 'Artifacts in Universe: ask an AI resident for a page, a mini app, a document or a drawing. Every change is kept as a version, and you choose who can open it, share it by link or publish it.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ArtifactsPage() {
  return <ArtifactsPageContent />
}
