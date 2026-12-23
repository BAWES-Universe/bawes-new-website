import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import ScriptingApiPageContent from './ScriptingContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/scripting'),
  title: 'Scripting API',
  description: 'Control rooms, players, state, and UI from your map scripts with the WorkAdventure scripting API — WA.ui, WA.room, WA.player, and WA.state.',
  openGraph: {
    title: 'Scripting API',
    description: 'Control rooms, players, state, and UI from your map scripts with the WorkAdventure scripting API — WA.ui, WA.room, WA.player, and WA.state.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Scripting API',
    description: 'Control rooms, players, state, and UI from your map scripts with the WorkAdventure scripting API — WA.ui, WA.room, WA.player, and WA.state.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function ScriptingApiPage() {
  return <ScriptingApiPageContent />
}
