import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseLearningPageContent from './LearningContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/learning'),
  title: 'Universe for Learning',
  description: 'Digital campuses, study rooms, and mentorship spaces. Walk into a lecture, join a study group, or meet your mentor in their virtual office.',
  openGraph: {
    title: 'Universe for Learning',
    description: 'Digital campuses, study rooms, and mentorship spaces. Walk into a lecture, join a study group, or meet your mentor in their virtual office.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Learning',
    description: 'Digital campuses, study rooms, and mentorship spaces. Walk into a lecture, join a study group, or meet your mentor in their virtual office.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseLearningPage() {
  return <UseCaseLearningPageContent />
}
