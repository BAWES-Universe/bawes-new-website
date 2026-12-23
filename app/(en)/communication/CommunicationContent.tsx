'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Section from '@/components/Section'
import Button from '@/components/ui/Button'
import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
const features = [
  { title: 'Proximity Chat', href: '/features/proximity-chat', icon: 'spatial_audio', description: 'Walk up to someone and a voice and video conversation starts.' },
  { title: 'Text Chat', href: '/features/text-chat', icon: 'chat', description: 'Real-time text messaging between users and groups within your universe.' },
  { title: 'Matrix Chat', href: '/features/matrix-chat', icon: 'hub', description: 'Direct messages and chat rooms on the open Matrix protocol, with history that stays.' },
  { title: 'Megaphone', href: '/features/megaphone', icon: 'campaign', description: 'A stage and an audience area. People on the stage are heard by the whole audience.' },
  { title: 'Meeting Rooms', href: '/features/meeting-rooms', icon: 'video_chat', description: 'Rooms where everyone inside talks together.' },
  { title: 'Screen Sharing', href: '/features/screen-sharing', icon: 'present_to_all', description: 'Share your screen with others in real-time during meetings.' },
  { title: 'Broadcasting & Events', href: '/features/broadcasting', icon: 'podcasts', description: 'Stream live events and broadcasts to your entire community.' },
  { title: 'Play Audio', href: '/features/play-audio', icon: 'music_note', description: 'Play music and sounds in an area. They get quieter as you walk away.' },
  { title: 'Follow', href: '/features/follow', icon: 'group_work', description: 'Ask people to follow you and walk through the map together.' },
  { title: 'Lock & Moderate', href: '/features/lock-discuss', icon: 'verified_user', description: 'Lock a conversation or a room so nobody else can join.' },
  { title: 'Emoji Reactions', href: '/features/emoji-reactions', icon: 'emoji_emotions', description: 'Express yourself with emoji reactions in chat and spatial spaces.' },
  { title: 'Availability Status', href: '/features/availability-status', icon: 'circle', description: 'Show your status: online, away, back in a moment, busy or do not disturb.' },
  { title: 'User Directory', href: '/features/user-directory', icon: 'group', description: 'Browse and connect with users across your universe.' },
]

export default function CommunicationContent() {
  return (
    <div className="pt-20">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }]}
        here="Communication"
        title={<>Communication that <span className="text-gradient-accent">feels natural</span></>}
        lead={<>Walk up and talk, type a message, share your screen, or speak to the whole room.</>}
        detail={[
          <>Connect, converse, and collaborate in real-time across your universe. From proximity voice to federated matrix chat, stay in touch with everyone.</>,
        ]}
        scene="talk"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="page_communication"
      />

      {/* Feature Grid */}
      <Section className="relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {features.map((feature, i) => (
              <Link key={feature.title} href={feature.href} className="group">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bento-card h-full"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(167,139,250,0.12)' }}>
                  <span className="material-symbols-outlined text-xl text-accent-purple">{feature.icon}</span>
                </div>
                <h3 className="font-headline-card text-headline-card text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{feature.description}</p>
                <div className="bento-card-arrow">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  Learn more
                </div>
              </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <PageClosing
        title={<>Ready to connect?</>}
        links={[{ label: 'Get started', href: '/contact' }, { label: 'See all features', href: '/features-overview' }]}
        source="page_communication"
      />
    </div>
  )
}
