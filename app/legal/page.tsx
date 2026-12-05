import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import LegalPageContent from './LegalContent'

export const metadata: Metadata = {
  title: 'Legal',
  description: 'Privacy policy, terms of service, and fair usage for BAWES Universe. Clear, honest legal terms for the decentralized future.',
  openGraph: {
    title: 'Legal',
    description: 'Privacy policy, terms of service, and fair usage for BAWES Universe. Clear, honest legal terms for the decentralized future.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Legal',
    description: 'Privacy policy, terms of service, and fair usage for BAWES Universe. Clear, honest legal terms for the decentralized future.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function LegalPage() {
  return <LegalPageContent />
}
