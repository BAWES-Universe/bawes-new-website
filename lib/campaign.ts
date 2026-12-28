/**
 * Campaign tags: the utm_* tags a visitor arrived with, kept for the visit and put on the Enter address, so that a
 * post can be matched to the people who reach a room. Only the five standard keys are read, nothing else about the
 * visitor. The game picks the room from the address path, so these do not change which room opens.
 */
import { useEffect, useState } from 'react'

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
const MAX_LENGTH = 100
const STORE = 'campaign_tags'

/* The latest tags seen since the page loaded. Used before storage, which may be blocked or fail to take a write. */
let memory = ''

/** Only the known keys, each cut to a safe length, encoded. */
function pick(query: string): string {
  const from = new URLSearchParams(query)
  const out = new URLSearchParams()
  for (const key of KEYS) {
    const value = from.get(key)?.slice(0, MAX_LENGTH)
    if (value) out.set(key, value)
  }
  return out.toString()
}

/** The tags of this visit as a query string, or ''. An address with tags replaces the ones kept before. */
function campaignTags(): string {
  if (typeof window === 'undefined') return ''
  const arrived = pick(window.location.search)
  if (arrived) {
    memory = arrived
    try {
      window.sessionStorage.setItem(STORE, arrived)
    } catch {}
    return arrived
  }
  if (memory) return memory
  try {
    return pick(window.sessionStorage.getItem(STORE) || '')
  } catch {
    return ''
  }
}

/** The address with this visit's tags in its query, ahead of any hash. Unchanged when there are none. */
export function withCampaignTags(url: string): string {
  const tags = campaignTags()
  if (!tags) return url
  const [base, ...hash] = url.split('#')
  const tagged = `${base}${base.includes('?') ? '&' : '?'}${tags}`
  return hash.length ? `${tagged}#${hash.join('#')}` : tagged
}

/**
 * For a link's href, so that opening it in a new tab by middle click or from the menu carries the tags too. It also
 * notes the tags as soon as the visitor arrives, before they move to another page.
 */
export function useCampaignHref(url: string): string {
  const [href, setHref] = useState(url)
  useEffect(() => setHref(withCampaignTags(url)), [url])
  return href
}
