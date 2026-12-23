import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AdminApiPageContent from './AdminApiContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/admin-api'),
  title: 'Admin API',
  description: 'REST API for managing users, worlds, rooms, and access programmatically. Connect Universe to your own member system, or let Orbit answer it for you.',
  openGraph: {
    title: 'Admin API',
    description: 'REST API for managing users, worlds, rooms, and access programmatically. Connect Universe to your own member system, or let Orbit answer it for you.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Admin API',
    description: 'REST API for managing users, worlds, rooms, and access programmatically. Connect Universe to your own member system, or let Orbit answer it for you.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AdminApiPage() {
  return <AdminApiPageContent />
}
