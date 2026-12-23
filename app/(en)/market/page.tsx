import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import MarketPageContent from './MarketContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/market'),
  title: 'Market',
  description: 'The BAWES Universe market — explore shops, services, and marketplaces inside shared spatial environments where transactions connect to the real world.',
  openGraph: {
    title: 'Market',
    description: 'The BAWES Universe market — explore shops, services, and marketplaces inside shared spatial environments where transactions connect to the real world.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Market',
    description: 'The BAWES Universe market — explore shops, services, and marketplaces inside shared spatial environments where transactions connect to the real world.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function MarketPage() {
  return <MarketPageContent />
}
