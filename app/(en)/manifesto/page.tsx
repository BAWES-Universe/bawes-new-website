import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ManifestoPageContent from './ManifestoContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/manifesto'),
  title: 'Manifesto',
  description: 'The BAWES Universe manifesto: we are not building an app, we are building a universe — a people-first environment that turns ideas into action.',
  openGraph: {
    title: 'Manifesto',
    description: 'The BAWES Universe manifesto: we are not building an app, we are building a universe — a people-first environment that turns ideas into action.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Manifesto',
    description: 'The BAWES Universe manifesto: we are not building an app, we are building a universe — a people-first environment that turns ideas into action.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ManifestoPage() {
  return <ManifestoPageContent />
}
