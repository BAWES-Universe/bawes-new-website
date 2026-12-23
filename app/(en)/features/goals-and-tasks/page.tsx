import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import GoalsAndTasksPageContent from './GoalsAndTasksContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/goals-and-tasks'),
  title: 'Goals and Tasks',
  description: 'Goals and tasks in Universe: give your Brick a goal, a schedule, a reminder or something to keep watch on. It works while you are away and messages you when something changes.',
  openGraph: {
    title: 'Goals and Tasks',
    description: 'Goals and tasks in Universe: give your Brick a goal, a schedule, a reminder or something to keep watch on. It works while you are away and messages you when something changes.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Goals and Tasks',
    description: 'Goals and tasks in Universe: give your Brick a goal, a schedule, a reminder or something to keep watch on. It works while you are away and messages you when something changes.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function GoalsAndTasksPage() {
  return <GoalsAndTasksPageContent />
}
