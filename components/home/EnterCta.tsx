'use client'

import { useCampaignHref } from '@/lib/campaign'
import { captureEnterUniverse, getCrossDomainUrl, UNIVERSE_URL } from '@/lib/posthog'

/** The main "Enter the Universe" button, in the brand's pill style. */
export default function EnterCta({ source, className = '', onEnter }: { source: string; className?: string; onEnter?: () => void }) {
  const href = useCampaignHref(UNIVERSE_URL)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault()
        captureEnterUniverse(source)
        window.open(getCrossDomainUrl(UNIVERSE_URL), '_blank', 'noopener')
        onEnter?.()
      }}
      className={`cta-primary ${className}`}
    >
      Enter the Universe
      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
    </a>
  )
}
