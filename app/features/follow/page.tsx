import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import FollowPageContent from './FollowContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/follow'),
  title: 'Follow',
  description: 'Ask the people in your conversation to follow you through the map. Perfect for tours, escorts, and staying together in crowded spaces.',
  openGraph: {
    title: 'Follow',
    description: 'Ask the people in your conversation to follow you through the map. Perfect for tours, escorts, and staying together in crowded spaces.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Follow',
    description: 'Ask the people in your conversation to follow you through the map. Perfect for tours, escorts, and staying together in crowded spaces.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function FollowPage() {
  return <FollowPageContent />
}
