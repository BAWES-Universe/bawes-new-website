import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MatrixChatPageContent from './MatrixChatContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/matrix-chat'),
  title: 'Matrix Chat',
  description: 'Matrix and Synapse integration for persistent chat history. Conversations survive between visits and stay in sync across rooms.',
  openGraph: {
    title: 'Matrix Chat',
    description: 'Matrix and Synapse integration for persistent chat history. Conversations survive between visits and stay in sync across rooms.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Matrix Chat',
    description: 'Matrix and Synapse integration for persistent chat history. Conversations survive between visits and stay in sync across rooms.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MatrixChatPage() {
  return <MatrixChatPageContent />
}
