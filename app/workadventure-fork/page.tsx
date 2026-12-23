import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import WorkAdventureForkPageContent from './WorkadventureForkContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/workadventure-fork'),
  title: 'WorkAdventure Fork',
  description: 'BAWES Universe is a fork of WorkAdventure. We extend the pioneering open-source spatial platform while maintaining upstream compatibility and contributing back.',
  openGraph: {
    title: 'WorkAdventure Fork',
    description: 'BAWES Universe is a fork of WorkAdventure. We extend the pioneering open-source spatial platform while maintaining upstream compatibility and contributing back.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'WorkAdventure Fork',
    description: 'BAWES Universe is a fork of WorkAdventure. We extend the pioneering open-source spatial platform while maintaining upstream compatibility and contributing back.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function WorkAdventureForkPage() {
  return <WorkAdventureForkPageContent />
}
