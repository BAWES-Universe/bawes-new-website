import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import WhiteLabelPageContent from './WhiteLabelContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/white-label'),
  title: 'White Label',
  description: 'Custom domain, logos, and branding for your own universe instance. Host it yourself and white-label the experience: your users see your brand, not ours.',
  openGraph: {
    title: 'White Label',
    description: 'Custom domain, logos, and branding for your own universe instance. Host it yourself and white-label the experience: your users see your brand, not ours.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'White Label',
    description: 'Custom domain, logos, and branding for your own universe instance. Host it yourself and white-label the experience: your users see your brand, not ours.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function WhiteLabelPage() {
  return <WhiteLabelPageContent />
}
