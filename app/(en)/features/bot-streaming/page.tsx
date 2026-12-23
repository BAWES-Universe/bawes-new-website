import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated, PartSteps } from '@/components/page/PageParts'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-streaming'),
  title: 'Brick Streaming Chat — Real-Time AI Responses',
  description: 'Brick responses stream into chat bubbles as the AI writes them. Watch the answer take shape in real time, with tool calls and media arriving along the way.',
  openGraph: {
    title: 'Brick Streaming Chat — Real-Time AI Responses',
    description: 'Brick responses stream into chat bubbles as the AI writes them. Watch the answer take shape in real time, with tool calls and media arriving along the way.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Streaming Chat — Real-Time AI Responses',
    description: 'Brick responses stream into chat bubbles as the AI writes them. Watch the answer take shape in real time, with tool calls and media arriving along the way.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotStreamingPage() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Streaming Chat"
        title={<>Watch AI think <span className="text-gradient-accent">in real time</span></>}
        lead={<>An answer from a Brick appears as it is written, so you are never staring at an empty bubble.</>}
        detail={[<>Brick responses stream into the chat as the model writes them. You see the answer take shape as it happens.</>]}
        scene="chat"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_streaming"
      />

      <PartSteps
        eyebrow="How it works"
        title="You read while it writes"
        steps={[
          { title: "You ask", text: "Say or type your question." },
          { title: "The answer starts at once", text: "The first words show up while the rest is still being written." },
          { title: "It keeps coming", text: "When the Brick stops to use a tool, it carries on from where it was." },
        ]}
      />

      <PartCards
        eyebrow="What you see"
        title="More than text"
        cards={[
          { icon: "stream", title: "Words as they come", text: "No long wait followed by a wall of text." },
          { icon: "build", title: "Tools along the way", text: "The owner of a Brick can show the names of the tools it uses in the chat, or keep them hidden.", more: { label: "Brick tool calling", href: "/features/bot-tools" } },
          { icon: "image", title: "Pictures in the same flow", text: "When a tool makes a picture or a file, it is sent to the chat with the reply.", more: { label: "Brick media sending", href: "/features/bot-media-sending" } },
          { icon: "record_voice_over", title: "Out loud too", text: "A Brick with a voice answers out loud, and the words also show in the chat.", more: { label: "Talking to residents out loud", href: "/guide/talking-out-loud" } },
        ]}
      />

      <PartBuilders
        title="Streamed from the model"
        body={[
          <>The Brick server passes the reply on as the model produces it. The chat adds the words to the bubble as they arrive. If you leave in the middle, the text stops where it was.</>,
        ]}
        facts={[
          ["Reply", "Streamed as it is written"],
          ["Tool calls", "Shown or hidden, per Brick"],
          ["Set up", "Nothing"],
        ]}
        links={[{ label: "Brick provider config", href: "/features/bot-provider-config" }]}
      />

      <PartRelated
        links={[
          { label: "Brick tool calling", href: "/features/bot-tools", note: "Bricks that get things done." },
          { label: "Brick provider config", href: "/features/bot-provider-config", note: "Pick the model for each Brick." },
          { label: "Text chat", href: "/features/text-chat", note: "Chat with the people around you." },
          { label: "Brick media sending", href: "/features/bot-media-sending", note: "Bricks that send pictures." },
        ]}
      />

      <PageClosing
        title={<>Ready to see AI think in real time?</>}
        body={<>Walk up to a Brick and ask it something.</>}
        links={[{ label: 'See all features', href: '/features-overview' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_streaming"
      />
    </div>
  )
}
