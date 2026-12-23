import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import PlatformContent from './PlatformContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/platform'),
  title: 'Platform Features',
  description: 'Self-hosting, the admin API, OIDC single sign-on, white-label branding, and the underlying technology stack — the platform that runs Universe.',
  openGraph: {
    title: 'Platform Features',
    description: 'Self-hosting, the admin API, OIDC single sign-on, white-label branding, and the underlying technology stack — the platform that runs Universe.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Platform Features',
    description: 'Self-hosting, the admin API, OIDC single sign-on, white-label branding, and the underlying technology stack — the platform that runs Universe.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function Platform() {
  return <PlatformContent />
}
