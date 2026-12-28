'use client'

import Link from 'next/link'
import LanguageLink from '@/components/LanguageLink'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCampaignHref } from '@/lib/campaign'
import { captureEnterUniverse, getCrossDomainUrl, UNIVERSE_URL } from '@/lib/posthog'

interface DropdownItem {
  label: string
  href: string
  description?: string
}

interface NavDropdown {
  label: string
  icon: string
  items: DropdownItem[]
}

const dropdowns: NavDropdown[] = [
  {
    label: 'Universe',
    icon: 'public',
    items: [
      { label: 'Things to do', href: '/#things', description: 'Seven places to start' },
      { label: 'Brick', href: '/features/brick', description: 'Your own AI companion' },
      { label: 'Brick templates', href: '/features/brick-templates', description: 'Start from a Brick someone shared' },
      { label: 'Goals and tasks', href: '/features/goals-and-tasks', description: 'It keeps working while you are away' },
      { label: 'A computer for your Brick', href: '/features/brick-computer', description: 'For the jobs no App can do' },
      { label: 'Apps', href: '/features/apps', description: '2,100+ Apps your Bricks can use' },
      { label: 'Artifacts', href: '/features/artifacts', description: 'Apps, pages, documents, drawings' },
      { label: 'Community', href: '/features/artifact-community', description: 'See what people made' },
      { label: 'Quests', href: '/features/quests', description: 'Little tours, led by your Brick' },
      { label: 'Orbit and your account', href: '/#orbit', description: 'Universes, worlds, rooms, passport' },
      { label: 'AI and voice', href: '/#apps', description: 'Any AI model, any voice' },
      { label: 'Universe AI', href: '/#universe-ai', description: 'Free to start, room to grow' },
    ],
  },
  {
    label: 'Features',
    icon: 'grid_view',
    items: [
      { label: 'Communication', href: '/communication', description: 'Proximity chat, text, voice, events' },
      { label: 'Bricks', href: '/ai-bots', description: 'Autonomous agents with memory & tools' },
      { label: 'Build & Create', href: '/build', description: 'Maps, scripting, entities, zones' },
      { label: 'Platform', href: '/platform', description: 'Self-hosting, auth, API, white label' },
    ],
  },
  {
    label: 'Use Cases',
    icon: 'cases',
    items: [
      { label: 'For Personal', href: '/use-cases/personal', description: 'AI companions, your own space' },
      { label: 'For Work', href: '/use-cases/work', description: 'Team spaces, focus rooms, standup residents' },
      { label: 'For Community', href: '/use-cases/community', description: 'Events, gaming, welcome residents' },
      { label: 'For Learning', href: '/use-cases/learning', description: 'Study rooms, AI teaching assistants' },
      { label: 'For Events', href: '/use-cases/events', description: 'Conferences, broadcasts, meetups' },
      { label: 'For Commerce', href: '/use-cases/commerce', description: 'Shops, services, members' },
      { label: 'For Market', href: '/use-cases/market', description: 'Brand showrooms, shops, marketplaces' },
    ],
  },
  {
    label: 'Developers',
    icon: 'code',
    items: [
      { label: 'Technology Stack', href: '/features/tech-stack', description: 'Built on open source' },
      { label: 'Scripting API', href: '/features/scripting', description: 'Extend with custom logic' },
      { label: 'MCP Integration', href: '/mcp-integration', description: 'Model Context Protocol' },
      { label: 'Self-Hosting', href: '/features/self-hosting', description: 'Deploy on your own infra' },
      { label: 'Open Source', href: '/open-source', description: 'Open source, 80+ repos' },
      { label: 'WorkAdventure Fork', href: '/workadventure-fork', description: 'Our open source roots' },
    ],
  },
  {
    label: 'About',
    icon: 'info',
    items: [
      { label: 'The Team', href: '/team', description: 'Meet the creators' },
      { label: 'Manifesto', href: '/manifesto', description: 'Our philosophy' },
      { label: 'The Empty Seat', href: '/empty-seat', description: 'A thought experiment' },
      { label: 'Legal', href: '/legal', description: 'Terms & policies' },
    ],
  },
]

const standaloneLinks = [
  { label: 'How It Works', href: '/how-it-works', icon: 'explore' },
  { label: 'Guide', href: '/guide', icon: 'menu_book' },
]

/* The Blog link lives in the footer. */
const topLinks: { label: string; href: string; external?: boolean }[] = [
  { label: 'Contact', href: '/contact' },
]

const getHubHref = (label: string) => {
  switch (label) {
    case 'Universe': return '/'
    case 'Features': return '/features-overview'
    case 'Use Cases': return '/use-cases'
    case 'Developers': return '/developers'
    case 'About': return '/about'
    default: return '/'
  }
}

const getViewAllText = (label: string) => {
  switch (label) {
    case 'Universe': return 'Start on the home page'
    case 'Features': return 'View all features'
    case 'Use Cases': return 'View all use cases'
    case 'Developers': return 'View all developer resources'
    case 'About': return 'View all about BAWES'
    default: return 'View all'
  }
}

/** "Enter the Universe" with the same tracking as the buttons on the pages. */
function EnterLink({ source, className, onNavigate }: { source: string; className: string; onNavigate?: () => void }) {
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
        onNavigate?.()
      }}
      className={className}
    >
      Enter the Universe
    </a>
  )
}

export default function Navigation() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setOpenDropdown(label)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 150)
  }

  return (
    <div ref={navRef}>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: isMobileOpen ? '#0a0a14' : isScrolled ? 'rgba(10, 10, 20, 0.85)' : 'transparent',
          backdropFilter: isScrolled && !isMobileOpen ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled && !isMobileOpen ? 'blur(20px)' : 'none',
          borderBottom: isScrolled || isMobileOpen ? '1px solid rgba(139, 92, 246, 0.15)' : '1px solid transparent',
          transition: 'background-color 0.3s, backdrop-filter 0.3s, border-color 0.3s',
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
              <Image
                src="/images/bawes-universe-logo.svg"
                alt="BAWES Universe"
                width={471}
                height={71}
                priority
                unoptimized
                className="h-7 min-[400px]:h-9 xl:h-7 2xl:h-8 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-0.5">
              {/* Standalone links (How It Works) */}
              {standaloneLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-1.5 px-2 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}

              {/* Dropdown nav items */}
              {dropdowns.map((dd) => (
                <div
                  key={dd.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(dd.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`flex items-center gap-0 px-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      openDropdown === dd.label
                        ? 'text-white bg-white/10'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Link
                      href={getHubHref(dd.label)}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-1.5"
                    >
                      {dd.label}
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setOpenDropdown(openDropdown === dd.label ? null : dd.label)
                      }}
                      className="flex items-center justify-center p-0.5 ml-0.5 cursor-pointer"
                      aria-label={`Toggle ${dd.label} menu`}
                      tabIndex={0}
                    >
                      <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === dd.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>

                  <AnimatePresence>
                    {openDropdown === dd.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute top-full left-0 mt-1 ${dd.items.length > 8 ? 'w-[34rem]' : 'w-72'} rounded-2xl p-2 shadow-2xl border border-purple-500/20`}
                        style={{
                          background: 'rgba(20, 18, 30, 0.97)',
                          backdropFilter: 'blur(24px)',
                          WebkitBackdropFilter: 'blur(24px)',
                        }}
                      >
                        <div className={`grid gap-0.5 ${dd.items.length > 8 ? 'grid-cols-2' : ''}`}>
                          {dd.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group/link"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-white/80 group-hover/link:text-white transition-colors">
                                  {item.label === 'See All' ? (
                                    <span className="flex items-center gap-1.5">
                                      <span className="material-symbols-outlined text-base text-purple-400">explore</span>
                                      {item.label}
                                    </span>
                                  ) : item.label}
                                </div>
                                {item.description && (
                                  <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{item.description}</p>
                                )}
                              </div>
                            </Link>
                          ))}
                        </div>
                        {/* Hub quick link */}
                        <Link
                          href={getHubHref(dd.label)}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between mt-1 px-3 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/10 to-blue-600/10 hover:from-purple-600/20 hover:to-blue-600/20 transition-colors border border-purple-500/10"
                        >
                          <span className="text-sm font-medium text-purple-300">
                            {getViewAllText(dd.label)}
                          </span>
                          <span className="material-symbols-outlined text-sm text-purple-400">arrow_forward</span>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {topLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-2 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                )
              ))}

              <LanguageLink className="px-2 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200" />

              {/* Discord Button */}
              <a
                href="https://discord.gg/CXceJWnwNT"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord"
                className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white text-sm font-medium transition-all whitespace-nowrap ml-1.5"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>

              <EnterLink source="nav" className="cta-primary !py-2.5 !px-5 !text-sm ml-2 whitespace-nowrap" />
            </div>

            {/* Mobile: Discord + Hamburger */}
            <div className="xl:hidden flex items-center gap-2">
              <LanguageLink short className="hidden min-[360px]:flex items-center h-10 px-2 text-sm font-medium text-white/80" />
              <a
                href="https://discord.gg/CXceJWnwNT"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 h-10 px-3 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white text-sm font-medium transition-all"
                aria-label="Discord"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10"
                aria-label="Toggle menu"
                aria-expanded={isMobileOpen}
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  {isMobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col xl:hidden overflow-y-auto"
            style={{ backgroundColor: 'rgba(10, 10, 20, 0.98)', backdropFilter: 'blur(24px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex-1 pt-24 pb-8 px-4 overflow-y-auto">
              <div className="mb-6 px-1">
                <EnterLink source="nav_mobile" className="cta-primary w-full justify-center" onNavigate={() => setIsMobileOpen(false)} />
              </div>

              {/* How It Works — standalone at top of mobile menu */}
              <div className="mb-6">
                <Link
                  href="/how-it-works"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <span className="material-symbols-outlined text-purple-400 text-lg">explore</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white/80">How It Works</div>
                    <p className="text-xs text-white/40 mt-0.5">Platform deep dive</p>
                  </div>
                </Link>
                <Link
                  href="/guide"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <span className="material-symbols-outlined text-purple-400 text-lg">menu_book</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white/80">Guide</div>
                    <p className="text-xs text-white/40 mt-0.5">Short pages in plain words</p>
                  </div>
                </Link>
              </div>

              {dropdowns.map((dd) => (
                <div key={dd.label} className="mb-6">
                  <Link
                    href={getHubHref(dd.label)}
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 mb-2"
                  >
                    <span className="material-symbols-outlined text-purple-400 text-lg">{dd.icon}</span>
                    <span className="text-sm font-semibold text-white/60 uppercase tracking-wider">{dd.label}</span>
                  </Link>
                  <div className="grid gap-0.5">
                    {dd.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium text-white/80">{item.label}</div>
                          {item.description && (
                            <p className="text-xs text-white/40 mt-0.5">{item.description}</p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="border-t border-white/10 pt-6 mt-6">
                {topLinks.map((link) => (
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all"
                    >
                      {link.label}
                    </Link>
                  )
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
