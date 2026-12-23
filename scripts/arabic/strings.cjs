/* Finds the words a visitor can read in a page or component source file. */
const ts = require('typescript')

/* Attributes, object keys and calls whose text is code, not words. */
const DENY_ATTR = new Set(['className', 'style', 'href', 'src', 'key', 'type', 'rel', 'target', 'id', 'htmlFor', 'method', 'action', 'source', 'scene', 'colour', 'color', 'kind', 'variant', 'thumb', 'slug', 'icon', 'viewBox', 'd', 'fill', 'stroke', 'strokeLinecap', 'strokeLinejoin', 'strokeWidth', 'loading', 'decoding', 'sizes', 'crossOrigin', 'as', 'role', 'autoComplete', 'inputMode', 'mode', 'position', 'ease', 'initial', 'animate', 'whileInView', 'transition', 'viewport', 'exit', 'whileHover', 'whileTap', 'preserveAspectRatio', 'points', 'transform', 'name', 'dir', 'lang', 'media', 'property', 'charSet', 'poster', 'accept', 'xmlns', 'aria-hidden', 'aria-current', 'aria-haspopup', 'aria-controls', 'aria-expanded'])
const DENY_PROP = new Set(['className', 'href', 'icon', 'kind', 'colour', 'color', 'thumb', 'slug', 'scene', 'source', 'key', 'type', 'id', 'ease', 'variant', 'src', 'd', 'fill', 'stroke', 'transform', 'style', 'position', '@type', '@context', '@id', 'url', 'logo', 'sameAs', 'image', 'images', 'card', 'metadataBase', 'canonical', 'bg', 'border', 'glow', 'accent', 'gradient', 'dot', 'ring', 'tone', 'size', 'align', 'side', 'mode', 'themeColor', 'target', 'rel', 'website', 'discord', 'repo', 'domain', 'anchor', 'lang', 'dir', 'emoji'])
const DENY_CALL = /^(capture[A-Za-z]*|alternatesFor|posthog.*|querySelector(All)?|getElementById|addEventListener|removeEventListener|getContext|matchMedia|setProperty|getPropertyValue|setAttribute|getAttribute|createElement|closest|require|redirect|Set|RegExp|encodeURIComponent|observe|.*Storage\..*|.*classList\..*|.*\.(includes|startsWith|endsWith|split|join|replace|indexOf|test|match))$/
const LETTER = /[A-Za-z]/

function isCode(n) {
  let c = n
  let p = n.parent
  while (p) {
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isLiteralTypeNode(p)) return true
    if (ts.isCaseClause(p) && p.expression === c) return true
    if (ts.isExpressionStatement(p) && p.expression === c) return true
    if (ts.isBinaryExpression(p) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.InKeyword].includes(p.operatorToken.kind)) return true
    if (ts.isElementAccessExpression(p) && p.argumentExpression === c) return true
    if (ts.isPropertyAssignment(p)) {
      if (p.name === c) return true
      if (DENY_PROP.has(p.name.getText().replace(/['"]/g, ''))) return true
    }
    if (ts.isPropertySignature(p)) return true
    if (ts.isJsxAttribute(p)) {
      const a = p.name.getText()
      return DENY_ATTR.has(a) || a.startsWith('data-') || a.startsWith('on')
    }
    if ((ts.isCallExpression(p) || ts.isNewExpression(p)) && p.expression !== c && DENY_CALL.test(p.expression.getText())) return true
    if (ts.isJsxElement(p)) {
      const tag = p.openingElement.tagName.getText()
      return tag === 'style' || tag === 'script' || /material-symbols/.test(p.openingElement.getText())
    }
    c = p
    p = p.parent
  }
  return false
}

const parse = (file, source) => ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

/* The same words however they are typed in the source: one space, plain quotes, no HTML entities. */
function keyOf(text) {
  return text
    .replace(/&apos;|&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;|“|”/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function strings(file, source) {
  const out = []
  ;(function walk(n) {
    if (ts.isJsxText(n)) {
      const value = keyOf(n.text)
      if (LETTER.test(value) && !isCode(n)) out.push({ kind: 'jsx', key: value, start: n.pos, end: n.end })
    } else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const value = n.text
      const looksLikeCode =
        /^(https?:|mailto:|\/|#|@\/|\.\.?\/|use client|--)/.test(value) ||
        /^[a-z0-9_\-./:%()#,]*$/.test(value) ||
        /(^|\s)(bg|text|border|flex|grid|rounded|px|py|from|to|via|shadow|hover|md|lg)[-:]/.test(value)
      if (LETTER.test(value) && !looksLikeCode && !isCode(n)) out.push({ kind: 'str', key: keyOf(value), start: n.getStart(), end: n.end })
    } else if (ts.isTemplateExpression(n)) {
      const value = n.getText().slice(1, -1)
      const words = [n.head.text, ...n.templateSpans.map((s) => s.literal.text)].join(' ')
      if (/[A-Za-z]{2,} |[A-Z][a-z]+/.test(words) && !/^(https?:|\/|#)/.test(words) && !/(rgba?|px|translate|rotate|scale|calc|var\(|gradient|bg-|text-|border-)/.test(value) && !isCode(n))
        out.push({ kind: 'tpl', key: value, start: n.getStart(), end: n.end })
    }
    ts.forEachChild(n, walk)
  })(parse(file, source))
  return out
}

module.exports = { strings, keyOf, parse }
