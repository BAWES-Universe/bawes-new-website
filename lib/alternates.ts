/**
 * The address of a page and of its twin in the other language, for search engines.
 * Pass the English address: the Arabic one is the same under /ar.
 */
export function alternatesFor(path: string) {
  const arabic = path === '/' ? '/ar' : `/ar${path}`
  return { canonical: './', languages: { en: path, ar: arabic, 'x-default': path } }
}
