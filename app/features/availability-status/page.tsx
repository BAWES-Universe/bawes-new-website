import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import AvailabilityStatusPageContent from './AvailabilityStatusContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/availability-status'),
  title: 'Availability Status',
  description: "Set your status: Online, Away, Back in a moment, Busy, or Do not disturb, so everyone knows when you are available.",
  openGraph: {
    title: 'Availability Status',
    description: "Set your status: Online, Away, Back in a moment, Busy, or Do not disturb, so everyone knows when you are available.",
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Availability Status',
    description: "Set your status: Online, Away, Back in a moment, Busy, or Do not disturb, so everyone knows when you are available.",
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function AvailabilityStatusPage() {
  return <AvailabilityStatusPageContent />
}
