import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import PageHero from '@/components/page/PageHero'
import PageClosing from '@/components/page/PageClosing'
import { PartBuilders, PartCards, PartRelated, PartSteps } from '@/components/page/PageParts'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/bot-file-parsing'),
  title: 'Brick File Parsing — PDF, Word, Excel, Web Pages',
  description: 'Drop a PDF, Word doc, Excel spreadsheet, or paste a URL. Bricks read the content and answer questions about it right in the chat.',
  openGraph: {
    title: 'Brick File Parsing — PDF, Word, Excel, Web Pages',
    description: 'Drop a PDF, Word doc, Excel spreadsheet, or paste a URL. Bricks read the content and answer questions about it right in the chat.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'Brick File Parsing — PDF, Word, Excel, Web Pages',
    description: 'Drop a PDF, Word doc, Excel spreadsheet, or paste a URL. Bricks read the content and answer questions about it right in the chat.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function BotFileParsingPage() {
  return (
    <div className="pt-20 relative min-h-screen overflow-hidden">

      <PageHero
        crumbs={[{ label: 'Features', href: '/features-overview' }, { label: 'Bricks', href: '/ai-bots' }]}
        here="Brick File Parsing"
        title={<>Bricks that <span className="text-gradient-accent">read your files</span></>}
        lead={<>Hand a Brick a PDF, a Word document, a spreadsheet or a web link, then ask it questions about what is inside.</>}
        detail={[<>Drop a PDF, Word doc, Excel spreadsheet or PowerPoint in the chat, or paste a link. The Brick reads it and answers questions about it.</>]}
        scene="resident"
        actions={[{ label: 'See all features', href: '/features-overview' }]}
        source="feature_bot_file_parsing"
      />

      <PartSteps
        eyebrow="How it works"
        title="Drop it in and ask"
        steps={[
          { title: "Send the file", text: "Attach it in the chat with the Brick, or paste a link to a web page." },
          { title: "The Brick reads it", text: "It pulls the text out of the file. You do not have to copy anything." },
          { title: "Ask away", text: "Ask for a summary, a number from page 12, or the three main points." },
        ]}
      />

      <PartCards
        eyebrow="What it reads"
        title="The files you already have"
        cards={[
          { icon: "picture_as_pdf", title: "PDF", text: "Contracts, reports, papers and manuals." },
          { icon: "description", title: "Word", text: "Documents written in Word." },
          { icon: "table_chart", title: "Excel", text: "Spreadsheets, turned into rows the Brick can read." },
          { icon: "slideshow", title: "PowerPoint", text: "The text, the tables and the speaker notes of every slide." },
          { icon: "language", title: "Web pages", text: "Paste a link and the Brick reads the page." },
          { icon: "data_object", title: "Text and data", text: "Plain text, JSON and XML files." },
          { icon: "image", title: "Pictures", text: "A Brick whose model has Vision can look at the pictures you send.", more: { label: "Brick provider config", href: "/features/bot-provider-config" } },
        ]}
      />

      <PartBuilders
        title="Read on the server, answered by the model"
        body={[
          <>The text is taken out of the file by the Brick server and handed to the AI model with your question. Nothing has to be installed.</>,
          <>The Brick keeps a list of the files from the chat, so you can ask about one again later. Ask the Brick to forget you and your files are removed at once.</>,
        ]}
        facts={[
          ["Documents", "PDF, Word, Excel, PowerPoint"],
          ["Web", "Pages by link"],
          ["Data", "Text, JSON, XML"],
          ["Pictures", "With a Vision model"],
        ]}
        links={[{ label: "Brick tool calling", href: "/features/bot-tools" }]}
      />

      <PartRelated
        links={[
          { label: "Brick tool calling", href: "/features/bot-tools", note: "Bricks that get things done." },
          { label: "Brick media sending", href: "/features/bot-media-sending", note: "Bricks that send pictures back." },
          { label: "Brick memory", href: "/features/bot-memory", note: "What a Brick remembers." },
          { label: "Brick gallery", href: "/features/bot-gallery", note: "Many pictures in one message." },
        ]}
      />

      <PageClosing
        title={<>Ready to let Bricks read your files?</>}
        body={<>Drop a document in the chat and ask your first question.</>}
        links={[{ label: 'See Brick tool calling', href: '/features/bot-tools' }, { label: 'Back to the home page', href: '/' }]}
        source="feature_bot_file_parsing"
      />
    </div>
  )
}
