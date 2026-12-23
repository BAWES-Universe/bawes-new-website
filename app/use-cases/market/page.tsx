import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import UseCaseMarketPageContent from './MarketContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/use-cases/market'),
  title: 'Universe for Market',
  description: 'Universe supports commerce as a spatial experience. People explore shops, services, and marketplaces together inside shared environments.',
  openGraph: {
    title: 'Universe for Market',
    description: 'Universe supports commerce as a spatial experience. People explore shops, services, and marketplaces together inside shared environments.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Universe for Market',
    description: 'Universe supports commerce as a spatial experience. People explore shops, services, and marketplaces together inside shared environments.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function UseCaseMarketPage() {
  return <UseCaseMarketPageContent />
}
