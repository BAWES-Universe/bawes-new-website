import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import TechStackPageContent from './TechStackContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/tech-stack'),
  title: 'Technology Stack',
  description: 'TypeScript, Node.js, WebRTC, AI, and MCP: the open source technologies powering every BAWES Universe world.',
  openGraph: {
    title: 'Technology Stack',
    description: 'TypeScript, Node.js, WebRTC, AI, and MCP: the open source technologies powering every BAWES Universe world.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Technology Stack',
    description: 'TypeScript, Node.js, WebRTC, AI, and MCP: the open source technologies powering every BAWES Universe world.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function TechStackPage() {
  return <TechStackPageContent />
}
