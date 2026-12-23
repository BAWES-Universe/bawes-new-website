import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCasePersonalPageContent from './PersonalContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/personal'),
  title: 'Universe for Personal Use',
  description: 'Build your own digital sanctuary with custom AI companions, rooms you design yourself, and a place where friends are always welcome to drop in.',
  openGraph: {
    title: 'Universe for Personal Use',
    description: 'Build your own digital sanctuary with custom AI companions, rooms you design yourself, and a place where friends are always welcome to drop in.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Personal Use',
    description: 'Build your own digital sanctuary with custom AI companions, rooms you design yourself, and a place where friends are always welcome to drop in.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCasePersonalPage() {
  return <UseCasePersonalPageContent />
}
