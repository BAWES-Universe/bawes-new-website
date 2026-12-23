import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MegaphonePageContent from './MegaphoneContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/megaphone'),
  title: 'Megaphone',
  description: 'Zone-based megaphone: designate speakers and listeners with Stage and Audience areas. Speak to a whole audience, or keep a zone quiet.',
  openGraph: {
    title: 'Megaphone',
    description: 'Zone-based megaphone: designate speakers and listeners with Stage and Audience areas. Speak to a whole audience, or keep a zone quiet.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Megaphone',
    description: 'Zone-based megaphone: designate speakers and listeners with Stage and Audience areas. Speak to a whole audience, or keep a zone quiet.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MegaphonePage() {
  return <MegaphonePageContent />
}
