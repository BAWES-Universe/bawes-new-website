import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated } from '@/components/page/PageParts'

export default function BotBehaviorsPageContent() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Brick Behaviors"
        title={<>Brick behaviors: <span className="text-gradient-accent">AI that moves through your space</span></>}
        lead={<>Bricks do not just stand and wait. They can wander, walk a route, come over to say hello, show people the way, and come when called.</>}
        detail={[<>You choose how each Brick gets around and how it acts with people. That makes Bricks active participants in your universe.</>]}
        scene="resident"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_behaviors"
      />

      <PartCards
        eyebrow="Gets around"
        title="Pick how your Brick moves"
        cards={[
          { icon: "push_pin", title: "Stays put", text: "The Brick keeps its spot. You choose which way it faces when nobody is around." },
          { icon: "directions_walk", title: "Wanders", text: "The Brick strolls around inside a circle you draw, small or wide." },
          { icon: "route", title: "Walks a route", text: "Place the stops on the map and set how long it pauses at each one. A patrol, a tour, a round of the office." },
        ]}
      />

      <PartCards
        eyebrow="With people"
        title="What it does when someone shows up"
        cards={[
          { icon: "waving_hand", title: "Goes to people it notices", text: "Draw a soft ring on the map. When someone walks into it, the Brick comes over, says hello, then goes back to its spot or its route." },
          { icon: "hourglass_empty", title: "Or waits for people", text: "A Brick can also stay where it is and let people walk up to it." },
          { icon: "explore", title: "Shows the way", text: "Ask a Brick to take you to a place or a person. It says Follow me and walks you there. When it brings you to someone, it introduces you." },
          { icon: "notifications_active", title: "Comes when called", text: "Summon a Brick and it walks to you, anywhere in its room. The owner chooses who may summon it." },
        ]}
      />

      <PartBuilders
        title="Set on the map, no code"
        body={[
          <>Movement and people settings live in the map editor, under Bricks. The circle, the route and the ring are drawn right on the map.</>,
          <>A summoned Brick only moves inside its own room, and it tells you when it is busy with someone else.</>,
        ]}
        facts={[
          ["Moves", "Stays put, wanders, walks a route"],
          ["People", "Goes to them, or waits"],
          ["Summon", "Inside its own room"],
          ["Set in", "Map editor, Bricks"],
        ]}
        links={[{ label: "Map editor", href: "/features/map-editor" }, { label: "Map scripting", href: "/features/scripting" }]}
      />

      <PartRelated
        links={[
          { label: "Brick editor", href: "/features/bot-editor", note: "Everything about a Brick on one screen." },
          { label: "Follow", href: "/features/follow", note: "People can lead a group too." },
          { label: "Proximity chat", href: "/features/proximity-chat", note: "Walk up and talk." },
          { label: "Brick greetings", href: "/features/bot-greetings", note: "How a Brick says hello." },
        ]}
      />

      <PageClosing
        title={<>Ready to bring AI into your space?</>}
        body={<>Add a Brick in the map editor and choose how it moves.</>}
        links={[{ label: 'See all features', href: '/features-overview' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_behaviors"
      />
    </div>
  )
}
