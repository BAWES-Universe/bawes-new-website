import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import OrbitOperatorPageContent from './OrbitOperatorContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/orbit-operator'),
  title: 'Orbit Operator',
  description: 'Orbit Operator is the dashboard for your universe: manage universes, worlds and rooms, members and roles, and see who visits, all from one place.',
  openGraph: {
    title: 'Orbit Operator',
    description: 'Orbit Operator is the dashboard for your universe: manage universes, worlds and rooms, members and roles, and see who visits, all from one place.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Orbit Operator',
    description: 'Orbit Operator is the dashboard for your universe: manage universes, worlds and rooms, members and roles, and see who visits, all from one place.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function OrbitOperatorPage() {
  return <OrbitOperatorPageContent />
}
