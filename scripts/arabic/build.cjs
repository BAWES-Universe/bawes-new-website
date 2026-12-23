/*
 * Writes the Arabic site from the English one, before every build.
 *
 *   app/(en)/**    ->  app/(ar)/ar/**     the same pages under /ar
 *   components/**  ->  components/ar/**
 *   lib/guide.ts   ->  lib/ar/guide.ts
 *
 * The words come from i18n/ar.json. Nothing written here is kept in git: change the English pages and the words.
 * `--check` fails when an English line has no Arabic yet.
 */
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const { strings, keyOf, parse } = require('./strings.cjs')

const ROOT = path.resolve(__dirname, '../..')
const EN_APP = 'app/(en)'
const AR_APP = 'app/(ar)/ar'
/* Components with no words of their own, used by both languages as they are. */
const SHARED = new Set(['LanguageLink', 'PostHogProvider', 'PostHogPageView', 'TouchHoverHandler'])

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8')
function files(dir) {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const p = `${dir}/${e.name}`
    if (e.isDirectory()) return p === 'components/ar' ? [] : files(p)
    return /\.tsx?$/.test(e.name) ? [p] : []
  })
}

const sources = [
  ...files(EN_APP).map((f) => ({ from: f, to: AR_APP + f.slice(EN_APP.length) })),
  ...files('components').filter((f) => !SHARED.has(path.basename(f).replace(/\.tsx?$/, ''))).map((f) => ({ from: f, to: f.replace('components/', 'components/ar/') })),
  { from: 'lib/guide.ts', to: 'lib/ar/guide.ts' },
]

/* The English addresses, to know which links to point at their Arabic twin. */
const routes = new Set(
  files(EN_APP)
    .filter((f) => /\/page\.tsx$/.test(f) && !f.includes('['))
    .map((f) => f.slice(EN_APP.length, -'/page.tsx'.length) || '/'),
)
routes.add('/market')
const arabicAddress = (value) => {
  const route = value.split(/[?#]/)[0] || '/'
  if (!value.startsWith('/') || !routes.has(route)) return null
  return value === '/' ? '/ar' : value.startsWith('/#') ? `/ar${value.slice(1)}` : `/ar${value}`
}

const words = JSON.parse(read('i18n/ar.json'))
const missing = new Map()

function arabicFor(file, key) {
  const own = words.files?.[file]
  if (own && key in own) return own[key]
  if (key in words.shared) return words.shared[key]
  if (!missing.has(key)) missing.set(key, file)
  return null
}

/* The import a copied file must use so that it reads the other copies. */
function importFor(file, spec) {
  if (spec.startsWith('.') && spec.endsWith('.css')) return '@/' + path.posix.join(path.posix.dirname(file), spec)
  if (spec.startsWith('.') && SHARED.has(path.posix.basename(spec))) return '@/components/' + path.posix.basename(spec)
  if (spec.startsWith('@/components/') && !spec.endsWith('.css') && !SHARED.has(spec.slice('@/components/'.length))) return spec.replace('@/components/', '@/components/ar/')
  if (spec === '@/lib/guide') return '@/lib/ar/guide'
  return null
}

function translate(file) {
  const source = read(file)
  const edits = []
  /* The Arabic goes in last, so that the arrow mirroring below leaves it as written. */
  const written = []
  const later = (text) => `\u0000${written.push(text) - 1}\u0000`
  const quoted = (text, q) => q + text.replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q
  const inAttribute = (start) => source[start - 1] === '='

  for (const s of strings(file, source)) {
    const arabic = arabicFor(file, s.key)
    if (arabic === null || arabic === s.key) continue
    const raw = source.slice(s.start, s.end)
    let text
    if (s.kind === 'jsx') {
      /* A space that joins these words to the tag beside them has to survive. */
      const lead = raw.match(/^\s*/)[0]
      const trail = raw.match(/\s*$/)[0]
      text = lead + later(/[{}<>]/.test(arabic) ? `{${quoted(arabic, "'")}}` : arabic) + trail
    } else if (s.kind === 'tpl') {
      text = later('`' + arabic + '`')
    } else {
      const literal = quoted(arabic, "'")
      text = later(inAttribute(s.start) ? `{${literal}}` : literal)
    }
    edits.push({ ...s, text })
  }

  const sf = parse(file, source)
  ;(function walk(n) {
    const call = n.parent && ts.isCallExpression(n.parent) ? n.parent.expression.getText() : ''
    const property = n.parent && ts.isPropertyAssignment(n.parent) ? n.parent.name.getText() : ''
    if (ts.isStringLiteral(n)) {
      const isImport = n.parent && (ts.isImportDeclaration(n.parent) || ts.isExportDeclaration(n.parent) || n.parent.kind === ts.SyntaxKind.ExternalModuleReference)
      if (isImport) {
        const spec = importFor(file, n.text)
        if (spec) edits.push({ start: n.getStart(), end: n.end, text: `'${spec}'` })
      } else if (!/^(alternatesFor|.*\.(startsWith|endsWith|includes|split|replace))$/.test(call) && property !== "'@id'") {
        const address = arabicAddress(n.text)
        if (address) edits.push({ start: n.getStart(), end: n.end, text: inAttribute(n.getStart()) ? `"${address}"` : `'${address}'` })
      }
    } else if (ts.isTemplateExpression(n) && call !== 'alternatesFor' && property !== "'@id'") {
      /* `/guide/${slug}` and `${SITE_URL}/guide/${slug}` point at the Arabic page as well. */
      for (const part of [n.head, ...n.templateSpans.map((s) => s.literal)]) {
        const top = part.text.match(/^\/[a-z0-9-]+(?=\/|$)/)?.[0]
        if (top && routes.has(top)) edits.push({ start: part.getStart(), end: part.getStart() + 1, text: source[part.getStart()] })
        if (top && routes.has(top)) edits.push({ start: part.getStart() + 1, end: part.getStart() + 1, text: '/ar' })
      }
    }
    ts.forEachChild(n, walk)
  })(sf)

  let out = source
  for (const e of edits.sort((a, b) => b.start - a.start || b.end - a.end)) out = out.slice(0, e.start) + e.text + out.slice(e.end)

  /* Arrows point the way the reader reads. */
  const mirrored = { '→': '←', '←': '→', arrow_forward: 'arrow_back', arrow_back: 'arrow_forward', chevron_right: 'chevron_left', chevron_left: 'chevron_right' }
  return out
    .replace(/→|←|\b(arrow_forward|arrow_back|chevron_right|chevron_left)\b/g, (m) => mirrored[m])
    .replace(/\u0000(\d+)\u0000/g, (_, i) => written[i])
}

/* The Arabic root layout: right to left, with the Arabic font, loaded on these pages only. */
function arabicLayout(text) {
  const must = (from, to) => {
    if (!text.includes(from)) throw new Error(`Arabic layout: "${from}" is no longer in app/(en)/layout.tsx`)
    text = text.replace(from, to)
  }
  must('<html lang="en" className="dark">', '<html lang="ar" dir="rtl" className="dark">')
  must("import '@/app/globals.css'", "import '@/app/globals.css'\nimport '@/i18n/arabic.css'")
  must('      </head>', '        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet" />\n      </head>')
  return text
}

const check = process.argv.includes('--check')
const out = sources.map(({ from, to }) => {
  let text = translate(from)
  if (from === `${EN_APP}/layout.tsx`) text = arabicLayout(text)
  return { to, text: `/* Written by scripts/arabic/build.cjs from ${from}. Do not edit. */\n` + text }
})

if (!check) {
  for (const dir of ['app/(ar)', 'components/ar', 'lib/ar']) fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true })
  for (const { to, text } of out) {
    fs.mkdirSync(path.join(ROOT, path.dirname(to)), { recursive: true })
    /* "use client" has to stay the first line. */
    fs.writeFileSync(path.join(ROOT, to), text.replace(/^(\/\*.*\*\/\n)(\s*(['"])use client\3;?\n)/, '$2$1'))
  }
}

if (process.argv.includes('--list')) fs.writeFileSync('/tmp/ar-missing.json', JSON.stringify([...missing]))
console.log(`Arabic: ${out.length} files, ${missing.size} lines without Arabic`)
if (missing.size) {
  const list = [...missing].map(([key, file]) => `  ${file}: ${key}`)
  console.warn(list.slice(0, check ? list.length : 10).join('\n'))
  if (check) process.exit(1)
}
