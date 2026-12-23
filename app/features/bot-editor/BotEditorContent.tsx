import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated, PartSteps } from '@/components/page/PageParts'

export default function BotEditorPageContent() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Brick Editor"
        title={<>Build a Brick. <span className="text-gradient-accent">No code.</span></>}
        lead={<>Set up everything about your Brick in one place: how it acts, how it talks, how it looks and who can use it.</>}
        detail={[<>A visual editor for the whole Brick. Behavior, personality, voice, tools and appearance sit side by side, inside the map editor.</>]}
        scene="resident"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_editor"
      />

      <PartSteps
        eyebrow="How it works"
        title="A new Brick in a minute"
        steps={[
          { title: "Open Bricks", text: "In the map editor, pick Bricks. It lists the residents that live in this room." },
          { title: "Press New Brick", text: "Give it a name and pick its avatar." },
          { title: "Shape it", text: "Open any part of the Brick and change it. Universe AI is ready to use, so there is no key to set up first." },
        ]}
      />

      <PartCards
        eyebrow="What you can set"
        title="One Brick, every part of it"
        cards={[
          { icon: "psychology", title: "Personality", text: "Write who the Brick is and how it should talk.", more: { label: "Brick greetings", href: "/features/bot-greetings" } },
          { icon: "memory", title: "Mind", text: "Run it on Universe AI or on your own AI key, and pick the model.", more: { label: "Brick provider config", href: "/features/bot-provider-config" } },
          { icon: "record_voice_over", title: "Voice", text: "Give it a voice. Search by name or language and hear a sample first.", more: { label: "Talking to residents out loud", href: "/guide/talking-out-loud" } },
          { icon: "directions_walk", title: "Moves and people", text: "Stay put, wander or walk a route. Go to people or wait for them.", more: { label: "Brick behaviors", href: "/features/bot-behaviors" } },
          { icon: "build", title: "Tools", text: "Connect tools and choose which ones it uses right away, asks about first, or never uses.", more: { label: "Brick tool calling", href: "/features/bot-tools" } },
          { icon: "shield_person", title: "Permissions", text: "Open it to everyone who can enter the room, guests too, or keep it to the roles and people you pick." },
          { icon: "face", title: "Looks", text: "Its avatar, its companion, its name and what it is for.", more: { label: "Brick avatars", href: "/features/bot-avatars" } },
          { icon: "monitoring", title: "Usage", text: "See how much it is used and what it ran on. You see who chatted, how much and when. Never what they said." },
        ]}
      />

      <PartBuilders
        title="It lives in the room"
        body={[
          <>A Brick placed in a room is edited where it stands, in the map editor. Its route and the area it wanders are drawn on the map.</>,
          <>Turn a Brick off and nobody sees it until you turn it back on. Nothing is lost.</>,
        ]}
        facts={[
          ["Where", "Map editor, Bricks"],
          ["Code needed", "None"],
          ["Works out of the box", "With Universe AI"],
        ]}
        links={[{ label: "Map editor", href: "/features/map-editor" }, { label: "Universe AI and your own keys", href: "/guide/universe-ai" }]}
      />

      <PartRelated
        links={[
          { label: "Brick behaviors", href: "/features/bot-behaviors", note: "How a Brick moves around." },
          { label: "Brick tool calling", href: "/features/bot-tools", note: "Bricks that get things done." },
          { label: "Brick memory", href: "/features/bot-memory", note: "What a Brick remembers." },
          { label: "Map editor", href: "/features/map-editor", note: "Where Bricks are made." },
        ]}
      />

      <PageClosing
        title={<>Ready to build your first Brick?</>}
        body={<>Open the map editor, go to Bricks and press New Brick. No code needed.</>}
        links={[{ label: 'See all features', href: '/features-overview' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_editor"
      />
    </div>
  )
}
