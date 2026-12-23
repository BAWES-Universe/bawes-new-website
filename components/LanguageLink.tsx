'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * Switches between English and Arabic and stays on the same page: every English address has its Arabic twin
 * under /ar. Shared by both languages as it is (scripts/arabic/build.cjs does not copy or translate it).
 */
export default function LanguageLink({ short = false, className }: { short?: boolean; className?: string }) {
  const pathname = usePathname() || '/'
  const arabic = pathname === '/ar' || pathname.startsWith('/ar/')
  const target = arabic ? pathname.slice(3) || '/' : pathname === '/' ? '/ar' : `/ar${pathname}`
  const label = arabic ? (short ? 'EN' : 'English') : short ? 'ع' : 'عربي'

  return (
    <Link href={target} lang={arabic ? 'en' : 'ar'} aria-label={arabic ? 'English' : 'عربي'} className={className}>
      {label}
    </Link>
  )
}
