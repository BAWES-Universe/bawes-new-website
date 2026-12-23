import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UserDirectoryPageContent from './UserDirectoryContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/user-directory'),
  title: 'User Directory',
  description: 'Browse users, see their status, and locate them on the map. Know who is online in real time, send a message, or walk up to them in one click.',
  openGraph: {
    title: 'User Directory',
    description: 'Browse users, see their status, and locate them on the map. Know who is online in real time, send a message, or walk up to them in one click.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'User Directory',
    description: 'Browse users, see their status, and locate them on the map. Know who is online in real time, send a message, or walk up to them in one click.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UserDirectoryPage() {
  return <UserDirectoryPageContent />
}
