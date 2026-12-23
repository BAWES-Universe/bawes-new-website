import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import BrickTemplatesPageContent from './BrickTemplatesContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/brick-templates'),
  title: 'Brick Templates',
  description: 'Brick templates in Universe: start a new Brick from a template someone shared, or share your own. Memory, chats, Apps and keys never travel with a template.',
  openGraph: {
    title: 'Brick Templates',
    description: 'Brick templates in Universe: start a new Brick from a template someone shared, or share your own. Memory, chats, Apps and keys never travel with a template.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Templates',
    description: 'Brick templates in Universe: start a new Brick from a template someone shared, or share your own. Memory, chats, Apps and keys never travel with a template.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BrickTemplatesPage() {
  return <BrickTemplatesPageContent />
}
