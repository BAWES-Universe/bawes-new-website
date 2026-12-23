import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import McpIntegrationPageContent from './McpIntegrationContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/mcp-integration'),
  title: 'MCP Integration',
  description: 'Model Context Protocol integration lets your Bricks connect to any tool, API, or data source — calendars, databases, ticketing systems, and more.',
  openGraph: {
    title: 'MCP Integration',
    description: 'Model Context Protocol integration lets your Bricks connect to any tool, API, or data source — calendars, databases, ticketing systems, and more.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'MCP Integration',
    description: 'Model Context Protocol integration lets your Bricks connect to any tool, API, or data source — calendars, databases, ticketing systems, and more.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function McpIntegrationPage() {
  return <McpIntegrationPageContent />
}
