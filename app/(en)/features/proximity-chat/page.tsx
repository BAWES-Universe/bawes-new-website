import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ProximityChatPageContent from './ProximityChatContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/proximity-chat'),
  title: 'Proximity Chat',
  description: 'Proximity voice and video chat over WebRTC. Walk up to someone and a conversation starts, walk away and it ends. Powered by LiveKit.',
  openGraph: {
    title: 'Proximity Chat',
    description: 'Proximity voice and video chat over WebRTC. Walk up to someone and a conversation starts, walk away and it ends. Powered by LiveKit.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Proximity Chat',
    description: 'Proximity voice and video chat over WebRTC. Walk up to someone and a conversation starts, walk away and it ends. Powered by LiveKit.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ProximityChatPage() {
  return <ProximityChatPageContent />
}
