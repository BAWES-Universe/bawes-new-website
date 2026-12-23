import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AvatarPlatformPageContent from './AvatarPlatformContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/avatar-platform'),
  title: 'Avatar Platform',
  description: 'The Avatar Platform powers cross-world identity. Your character, your name and your companion stay with you across every universe you visit.',
  openGraph: {
    title: 'Avatar Platform',
    description: 'The Avatar Platform powers cross-world identity. Your character, your name and your companion stay with you across every universe you visit.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Avatar Platform',
    description: 'The Avatar Platform powers cross-world identity. Your character, your name and your companion stay with you across every universe you visit.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AvatarPlatformPage() {
  return <AvatarPlatformPageContent />
}
