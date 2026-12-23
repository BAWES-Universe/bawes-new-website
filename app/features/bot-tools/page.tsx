import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated, PartSteps } from '@/components/page/PageParts'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-tools'),
  title: 'Brick Tool Calling — MCP Integration',
  description: 'Bricks interact with APIs and external tools through MCP. Generate images and video, research the web, and more, with approvals for anything that changes or sends.',
  openGraph: {
    title: 'Brick Tool Calling — MCP Integration',
    description: 'Bricks interact with APIs and external tools through MCP. Generate images and video, research the web, and more, with approvals for anything that changes or sends.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick Tool Calling — MCP Integration',
    description: 'Bricks interact with APIs and external tools through MCP. Generate images and video, research the web, and more, with approvals for anything that changes or sends.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotToolsPage() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">
      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Brick Tool Calling"
        title={<>Bricks that <span className="text-gradient-accent">do things</span></>}
        lead={<>Bricks can use tools and outside services to get real work done for you, not just talk about it.</>}
        detail={[<>Bricks connect to APIs and outside tools through MCP, the Model Context Protocol. You decide which tools a Brick uses right away, which it asks about first, and which it never touches.</>]}
        scene="resident"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_tools"
      />

      <PartSteps
        eyebrow="How it works"
        title="Connect, sort, done"
        steps={[
          { title: "Connect a server", text: "Add an MCP server to your Brick. Universe reads the list of tools it offers." },
          { title: "Tools are sorted", text: "Each tool lands under a heading by what it does. Move any tool if you see it differently." },
          { title: "Choose for each heading", text: "The Brick uses those tools right away, asks first, or never." },
        ]}
      />

      <PartCards
        eyebrow="The four headings"
        title="Sorted by what a tool can do"
        cards={[
          { icon: "search", title: "Looks things up", text: "Reads and finds things. Changes nothing." },
          { icon: "auto_awesome", title: "Makes new things", text: "Makes something new, like an image or a song.", more: { label: "Brick media sending", href: "/features/bot-media-sending" } },
          { icon: "edit", title: "Changes things", text: "Creates or edits things in another app, like an issue or a post." },
          { icon: "send", title: "Deletes or sends out", text: "Deletes things, or sends email and messages outside Universe." },
        ]}
      />

      <PartCards
        eyebrow="You stay in charge"
        title="A Brick that asks before it acts"
        cards={[
          { icon: "fact_check", title: "Asking for approvals", text: "Before a Brick changes, deletes or sends, it shows a card and waits for your OK. No answer means nothing is done.", more: { label: "Residents ask first", href: "/guide/residents-ask-first" } },
          { icon: "shield_person", title: "Who may ask for what", text: "Choose who can have the Brick change things, and who can have it delete or send." },
          { icon: "visibility", title: "Show tool calls", text: "Show the names of the tools a Brick uses in the chat, or keep them hidden." },
          { icon: "description", title: "Files in, media out", text: "Bricks also read the files you send and deliver what their tools make.", more: { label: "Brick file parsing", href: "/features/bot-file-parsing" } },
        ]}
      />

      <PartBuilders
        title="Built on MCP"
        body={[
          <>MCP, the Model Context Protocol, is an open standard for giving tools to AI models. Any MCP server works, whichever AI model the Brick runs on.</>,
          <>You can set how long a Brick waits for a tool to answer and how many tools it may use before it replies.</>,
        ]}
        facts={[
          ["Protocol", "MCP"],
          ["Works with", "Any model that can use tools"],
          ["Approvals", "For each heading"],
          ["Set in", "Map editor, Bricks, Tools"],
        ]}
        links={[{ label: "MCP integration", href: "/mcp-integration" }, { label: "Brick media sending", href: "/features/bot-media-sending" }, { label: "Brick file parsing", href: "/features/bot-file-parsing" }]}
      />

      <PartRelated
        links={[
          { label: "Apps", href: "/features/apps", note: "Connect an app once, then pick which Bricks use it." },
          { label: "MCP integration", href: "/mcp-integration", note: "How tools plug into Universe." },
          { label: "Brick media sending", href: "/features/bot-media-sending", note: "Bricks that send pictures." },
          { label: "Brick file parsing", href: "/features/bot-file-parsing", note: "Bricks that read your files." },
          { label: "Residents ask first", href: "/guide/residents-ask-first", note: "The approval card, in the Guide." },
        ]}
      />

      <PageClosing
        title={<>Ready to give your Bricks tools?</>}
        body={<>Connect an MCP server to your Brick and choose what it may do.</>}
        links={[{ label: 'See all features', href: '/features-overview' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_tools"
      />
    </div>
  )
}
