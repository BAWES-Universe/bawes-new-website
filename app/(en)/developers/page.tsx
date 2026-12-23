import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import DevelopersPageContent from './DevelopersContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/developers'),
  title: 'Developer Hub',
  description: 'Resources for building on BAWES Universe — the technology stack, scripting API, MCP integration, self-hosting, open source, and admin tooling.',
  openGraph: {
    title: 'Developer Hub',
    description: 'Resources for building on BAWES Universe — the technology stack, scripting API, MCP integration, self-hosting, open source, and admin tooling.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Developer Hub',
    description: 'Resources for building on BAWES Universe — the technology stack, scripting API, MCP integration, self-hosting, open source, and admin tooling.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function DevelopersPage() {
  return <DevelopersPageContent />
}
