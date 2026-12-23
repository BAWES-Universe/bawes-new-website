import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated, PartSteps } from '@/components/page/PageParts'

export default function BotAvatarsPageContent() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Brick Avatars"
        title={<>Give your Brick <span className="text-gradient-accent">a face</span></>}
        lead={<>Pick how each Brick looks, so it feels like someone who lives in your room and not a chat box.</>}
        detail={[<>A Brick wears an avatar like everyone else. Pick it when you make the Brick, and change it whenever you like.</>]}
        scene="looks"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_avatars"
      />

      <PartSteps
        eyebrow="How it works"
        title="A look in three taps"
        steps={[
          { title: "Make a Brick", text: "In the map editor, open Bricks and press New Brick. Give it a name." },
          { title: "Pick its avatar", text: "Choose the avatar it wears. People see it on the map with its name above its head." },
          { title: "Change it any time", text: "Open the Brick, go to Looks and press Change." },
        ]}
      />

      <PartCards
        eyebrow="What you can do"
        title="Make it one of the locals"
        cards={[
          { icon: "face", title: "A body like yours", text: "Bricks use the same avatars as people. They walk, turn and stand in a conversation like anyone else.", more: { label: "Avatars", href: "/features/woka-avatars" } },
          { icon: "pets", title: "A companion", text: "Give your Brick a little companion from the list your room offers." },
          { icon: "badge", title: "A name and a purpose", text: "Name your Brick and write what it is for, so people know who they are talking to." },
          { icon: "visibility_off", title: "Off for now", text: "Turn a Brick off and nobody sees it until you turn it back on." },
        ]}
      />

      <PartBuilders
        title="Where the avatars come from"
        body={[
          <>A Brick picks from the same avatars the people in your Universe can wear, so it looks like it belongs there.</>,
        ]}
        facts={[
          ["Avatars", "The same ones people wear"],
          ["Companions", "From the room list"],
          ["Set in", "Map editor, Bricks"],
        ]}
        links={[{ label: "Avatar platform", href: "/features/avatar-platform" }, { label: "Brick editor", href: "/features/bot-editor" }]}
      />

      <PartRelated
        links={[
          { label: "Brick editor", href: "/features/bot-editor", note: "Everything about a Brick on one screen." },
          { label: "Brick behaviors", href: "/features/bot-behaviors", note: "How a Brick moves around." },
          { label: "Avatars", href: "/features/woka-avatars", note: "The avatars people and Bricks wear." },
          { label: "Avatar platform", href: "/features/avatar-platform", note: "Where avatars are managed." },
        ]}
      />

      <PageClosing
        title={<>Ready to give your Brick a face?</>}
        body={<>Make a Brick, pick its avatar, and watch it walk into the room.</>}
        links={[{ label: 'See all features', href: '/features-overview' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_avatars"
      />
    </div>
  )
}
