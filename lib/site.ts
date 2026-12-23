/** The public address of this website. Used for canonical links, the sitemap and social cards. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bawes.net').replace(/\/+$/, '')

export const SOCIAL_IMAGE = {
  url: '/images/universe-social.png',
  width: 1200,
  height: 630,
  alt: 'Enter the Universe — an avatar and Brick approach a glowing doorway.',
}
