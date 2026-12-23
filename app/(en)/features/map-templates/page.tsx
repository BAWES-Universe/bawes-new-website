import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MapTemplatesPageContent from './MapTemplatesContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/map-templates'),
  title: 'Map Templates',
  description: 'Pre-built room layouts for common use cases, sorted by category. Create a room from a template in one step, then extend or customize it.',
  openGraph: {
    title: 'Map Templates',
    description: 'Pre-built room layouts for common use cases, sorted by category. Create a room from a template in one step, then extend or customize it.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Map Templates',
    description: 'Pre-built room layouts for common use cases, sorted by category. Create a room from a template in one step, then extend or customize it.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MapTemplatesPage() {
  return <MapTemplatesPageContent />
}
