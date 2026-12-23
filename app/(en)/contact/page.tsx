import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ContactPageContent from './ContactContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/contact'),
  title: 'Contact Us',
  description: 'Get in touch with the BAWES team about Universe, partnerships, support, or hands-on help executing your project.',
  openGraph: {
    title: 'Contact Us',
    description: 'Get in touch with the BAWES team about Universe, partnerships, support, or hands-on help executing your project.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Contact Us',
    description: 'Get in touch with the BAWES team about Universe, partnerships, support, or hands-on help executing your project.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ContactPage() {
  return <ContactPageContent />
}
