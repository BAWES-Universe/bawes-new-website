import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next';
import React from 'react';
import Section from '@/components/Section';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'

export const metadata: Metadata = {
  alternates: alternatesFor('/features-overview'),
  title: 'Features Overview — Everything Universe Can Do',
  description: 'Explore every feature in the BAWES Universe platform — Bricks, spatial world, MCP integration, communication, and more.',
  openGraph: {
    title: 'Features Overview — Everything Universe Can Do',
    description: 'Explore every feature in the BAWES Universe platform — Bricks, spatial world, MCP integration, communication, and more.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Features Overview — Everything Universe Can Do',
    description: 'Explore every feature in the BAWES Universe platform — Bricks, spatial world, MCP integration, communication, and more.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

interface FeatureCardProps {
  href: string;
  icon: string;
  title: string;
  desc: string;
}

function FeatureCard({ href, icon, title, desc }: FeatureCardProps) {
  return (
    <Link href={href} className="glass-card p-6 rounded-xl flex flex-col h-full cursor-pointer hover-lift">
      <div className="flex justify-between items-start mb-4">
        <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
      </div>
      <h3 className="font-headline-card text-lg mb-2">{title}</h3>
      <p className="text-text-secondary text-sm flex-grow">{desc}</p>
      <div className="card-arrow">
        Learn more <span className="material-symbols-outlined">arrow_forward</span>
      </div>
    </Link>
  );
}

export default function FeaturesOverviewPage() {
  return (
    <div className="pt-20">
      <PageHero
        crumbs={[]}
        here="Features"
        eyebrow="All features"
        title={<><span className="text-gradient-accent">Everything</span> Universe can do</>}
        lead={<>Every way to talk, build and run your own space, on one page. Pick anything to see how it works.</>}
        detail={[
          <>Explore every feature, component, and capability in the BAWES Universe platform. Click any feature to learn more about the future of spatial intelligence.</>,
        ]}
        scene="fire"
        actions={[{ label: 'What people build', href: '/use-cases' }]}
        source="page_features_overview"
      />
    <main className="max-w-container-max mx-auto px-gutter space-y-24 pb-section-padding-v">
      {/* SECTION 1: Communication */}
      <section>
        <div className="mb-12">
          <h2 className="font-headline-section text-headline-section mb-4">
            <Link href="/communication" className="hover:text-primary transition-colors">Communication</Link>
          </h2>
          <p className="text-text-secondary max-w-2xl">Connect, converse, and collaborate in real-time across your universe. From proximity voice to broadcasting, stay in touch with everyone.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
          <FeatureCard href="/features/proximity-chat" icon="forum" title="Proximity Chat" desc="Walk up to someone and a voice and video conversation starts." />
          <FeatureCard href="/features/megaphone" icon="diversity_3" title="Megaphone" desc="A stage and an audience area. People on the stage are heard by the whole audience." />
          <FeatureCard href="/features/broadcasting" icon="podcasts" title="Broadcasting" desc="Create live events that stream audio and video across the entire universe." />
          <FeatureCard href="/features/meeting-rooms" icon="meeting_room" title="Meeting Rooms" desc="Rooms where everyone inside talks together." />
          <FeatureCard href="/features/text-chat" icon="chat" title="Text Chat" desc="Real-time text messaging between users and groups within your universe." />
          <FeatureCard href="/features/matrix-chat" icon="hub" title="Matrix Chat" desc="Direct messages and chat rooms on the open Matrix protocol, with history that stays." />
          <FeatureCard href="/features/screen-sharing" icon="present_to_all" title="Screen Sharing" desc="Share your screen with others in real-time during meetings." />
          <FeatureCard href="/features/play-audio" icon="music_note" title="Play Audio" desc="Play music and sounds in an area. They get quieter as you walk away." />
          <FeatureCard href="/features/follow" icon="group_work" title="Follow" desc="Ask people to follow you and walk through the map together." />
          <FeatureCard href="/features/lock-discuss" icon="verified_user" title="Lock & Moderate" desc="Lock a conversation or a room so nobody else can join." />
          <FeatureCard href="/features/emoji-reactions" icon="emoji_emotions" title="Emoji Reactions" desc="Express yourself with emoji reactions in chat and spatial spaces." />
          <FeatureCard href="/features/availability-status" icon="circle" title="Availability Status" desc="Show your status: online, away, back in a moment, busy or do not disturb." />
          <FeatureCard href="/features/user-directory" icon="group" title="User Directory" desc="Browse and connect with users across your universe." />
        </div>
      </section>

      {/* SECTION 2: AI Bots */}
      <section className="relative">
        <div className="mb-12">
          <h2 className="font-headline-section text-headline-section mb-4">
            <Link href="/ai-bots" className="hover:text-primary transition-colors">Bricks</Link>
          </h2>
          <p className="text-text-secondary max-w-2xl">Intelligent residents that inhabit your universe. Create, configure, and deploy Bricks that interact, remember, and act.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
          <FeatureCard href="/features/brick" icon="smart_toy" title="Brick" desc="Your own AI companion. Everyone gets one, and it is yours from day one." />
          <FeatureCard href="/features/apps" icon="apps" title="Apps" desc="Connect email, calendar, GitHub and 2,100+ more. You choose what runs right away and what asks first." />
          <FeatureCard href="/features/artifacts" icon="auto_awesome" title="Artifacts" desc="Ask for a page, a mini app, a document or a drawing, and keep what it makes." />
          <FeatureCard href="/features/artifact-community" icon="public" title="Community" desc="Make an artifact public, feature your best, and find what other people made." />
          <FeatureCard href="/features/brick-templates" icon="content_copy" title="Brick Templates" desc="Start a new Brick from one someone shared, or share yours." />
          <FeatureCard href="/features/goals-and-tasks" icon="flag" title="Goals and Tasks" desc="Give your Brick a goal, a schedule or a reminder. It keeps at it while you are away." />
          <FeatureCard href="/features/brick-computer" icon="computer" title="A Computer for Your Brick" desc="For the jobs no App can do. Watch it work, and take over when you want." />
          <FeatureCard href="/features/bot-behaviors" icon="psychology" title="Brick Behaviors" desc="Bricks that stay put, wander, walk a route, come over and show the way." />
          <FeatureCard href="/features/bot-memory" icon="memory" title="Brick Memory" desc="Bricks remember past interactions, creating persistent relationships with users." />
          <FeatureCard href="/features/bot-streaming" icon="stream" title="Streaming Chat" desc="Replies that appear in the chat as the Brick writes them." />
          <FeatureCard href="/features/bot-tools" icon="construction" title="Brick Tool Calling" desc="Bricks can interact with APIs and external tools to perform real-world tasks." />
          <FeatureCard href="/features/bot-avatars" icon="face" title="Brick Avatars" desc="Customize Brick appearances with unique avatars and visual identities." />
          <FeatureCard href="/features/bot-emotions" icon="favorite" title="Brick Emotions" desc="Feelings a Brick builds toward each person, from how their chats go." />
          <FeatureCard href="/features/bot-greetings" icon="waving_hand" title="Brick Greetings" desc="A hello in the Brick’s own words when someone comes close." />
          <FeatureCard href="/features/bot-provider-config" icon="settings" title="Brick Provider Config" desc="Configure AI providers — OpenAI, Anthropic, local models, and more." />
          <FeatureCard href="/features/recursive-bots" icon="device_hub" title="Recursive Bricks" desc="Ask your Brick for a helper and it makes one. Or run a team of Bricks in one room, each with its own model, memory and tools." />
          <FeatureCard href="/features/bot-editor" icon="edit" title="Brick Editor" desc="Visual editor to create, tweak, and manage your entire fleet of Bricks." />
          <FeatureCard href="/features/bot-file-parsing" icon="description" title="Brick File Parsing" desc="Bricks analyze PDF, Word, Excel, and web pages — extract content and answer questions." />
          <FeatureCard href="/features/bot-media-sending" icon="image" title="Brick Media Sending" desc="Pictures, video and files a Brick makes with its tools arrive in your chat." />
          <FeatureCard href="/features/bot-gallery" icon="photo_library" title="Brick Gallery" desc="Multi-image gallery messages with responsive grid and full-screen lightbox." />
          <FeatureCard href="/features/bot-pending-media" icon="schedule" title="Brick Pending Media" desc="Queue media for delivery when users return — nothing gets lost." />
        </div>
      </section>

      {/* SECTION 3: Build & Create */}
      <section>
        <div className="mb-12">
          <h2 className="font-headline-section text-headline-section mb-4">
            <Link href="/build" className="hover:text-primary transition-colors">Build &amp; Create</Link>
          </h2>
          <p className="text-text-secondary max-w-2xl">Everything you need to build, shape, and expand your universe. Maps, entities, scripts, and more — all at your fingertips.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
          <FeatureCard href="/features/maps" icon="map" title="Maps" desc="Tiled maps with layers, walls and areas that do things." />
          <FeatureCard href="/features/map-templates" icon="dashboard_customize" title="Map Templates" desc="Pre-configured spatial blueprints for offices, campuses, and events." />
          <FeatureCard href="/features/map-editor" icon="edit_square" title="Inline Map Editor" desc="Edit your world in real-time without leaving the platform." />
          <FeatureCard href="/features/avatar-platform" icon="face_6" title="Avatar Platform" desc="Avatar sets and companions, and who may wear them." />
          <FeatureCard href="/features/woka-avatars" icon="face" title="Avatars" desc="Pick a colourful avatar or build your own, and wear it in every world." />
          <FeatureCard href="/features/area-zones" icon="widgets" title="Area Zones" desc="Define zones with custom behaviors, permissions, and environmental effects." />
          <FeatureCard href="/features/entity-editor" icon="view_in_ar" title="Entity Editor" desc="Place, configure, and manage interactive entities on your maps." />
          <FeatureCard href="/features/scripting" icon="code" title="Scripting API" desc="Extend functionality with a powerful scripting API for custom logic." />
          <FeatureCard href="/features/teleport" icon="near_me" title="Teleport" desc="Walk through an exit and arrive in another room." />
          <FeatureCard href="/features/quests" icon="explore" title="Quests" desc="Set a few stops for your visitors. Their Brick leads them through." />
          <FeatureCard href="/features/orbit-operator" icon="space_dashboard" title="Orbit Operator" desc="The dashboard for your universe: worlds, rooms, members, roles and visitors." />
          <FeatureCard href="/features/searchable" icon="search" title="Searchable" desc="Mark a place or an object as searchable, so people can find it on the map." />
        </div>
      </section>

      {/* SECTION 4: Platform */}
      <section>
        <div className="mb-12">
          <h2 className="font-headline-section text-headline-section mb-4">
            <Link href="/platform" className="hover:text-primary transition-colors">Platform</Link>
          </h2>
          <p className="text-text-secondary max-w-2xl">The engine that powers your universe. Self-host it, put your brand on it, and connect it to your own systems.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
          <FeatureCard href="/features/self-hosting" icon="dns" title="Self-Hosting" desc="Complete data sovereignty. Deploy BAWES Universe on your own private infrastructure." />
          <FeatureCard href="/features/admin-api" icon="api" title="Admin API" desc="The REST API between the game and your member system, for users, worlds and access." />
          <FeatureCard href="/features/oidc-auth" icon="fingerprint" title="OIDC Auth" desc="Sign in with OpenID Connect, using the accounts people already have." />
          <FeatureCard href="/features/white-label" icon="palette" title="White Label" desc="Custom domain, logos, and branding when you host Universe yourself." />
          <FeatureCard href="/features/tech-stack" icon="layers" title="Technology Stack" desc="TypeScript, Node.js, WebRTC, AI, MCP — the technologies that power every world." />
        </div>
      </section>

      {/* MCP & Extensions */}
      <section>
        <div className="mb-12">
          <h2 className="font-headline-section text-headline-section mb-4">
            <Link href="/mcp-integration" className="hover:text-primary transition-colors">MCP &amp; Extensions</Link>
          </h2>
          <p className="text-text-secondary max-w-2xl">Connect to any data source or extend the platform with Model Context Protocol and open-source foundations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <FeatureCard href="/mcp-integration" icon="hub" title="Server Management" desc="Add, test and remove Model Context Protocol servers for each Brick." />
          <FeatureCard href="/mcp-integration" icon="key" title="Auth Protocols" desc="Support for OAuth, Bearer, and API Key authentication for secure MCP connections." />
          <FeatureCard href="/mcp-integration" icon="visibility" title="Tool calls in chat" desc="Show the names of the tools a Brick uses in the chat, or keep them hidden." />
          <FeatureCard href="/mcp-integration" icon="lock" title="Approvals" desc="A Brick asks first before it changes, deletes or sends anything with a tool." />
          <FeatureCard href="/workadventure-fork" icon="terminal" title="WorkAdventure Fork" desc="Universe is built on WorkAdventure, the open source project for walk-around spaces." />
        </div>
      </section>
    </main>
      <PageClosing
        title={<>Come and see it for yourself</>}
        body={<>Walk in, say hello, and look around.</>}
        links={[{ label: 'How it works', href: '/how-it-works' }, { label: 'What people build', href: '/use-cases' }]}
        source="page_features_overview"
      />
    </div>
  );
}
