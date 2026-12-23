import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseCommercePageContent from './CommerceContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/commerce'),
  title: 'Universe for Commerce',
  description: 'Turn your spatial world into a place to do business. Show your products, services, and events inside the experience, with staff and Bricks at the counter.',
  openGraph: {
    title: 'Universe for Commerce',
    description: 'Turn your spatial world into a place to do business. Show your products, services, and events inside the experience, with staff and Bricks at the counter.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Commerce',
    description: 'Turn your spatial world into a place to do business. Show your products, services, and events inside the experience, with staff and Bricks at the counter.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseCommercePage() {
  return <UseCaseCommercePageContent />
}
