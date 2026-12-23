import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseCommunityPageContent from './CommunityContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/community'),
  title: 'Universe for Community',
  description: 'Hangouts, gaming groups, fan communities, and meetups: build a space where people actually want to spend time and feel they belong.',
  openGraph: {
    title: 'Universe for Community',
    description: 'Hangouts, gaming groups, fan communities, and meetups: build a space where people actually want to spend time and feel they belong.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Community',
    description: 'Hangouts, gaming groups, fan communities, and meetups: build a space where people actually want to spend time and feel they belong.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseCommunityPage() {
  return <UseCaseCommunityPageContent />
}
