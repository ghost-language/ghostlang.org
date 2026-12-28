// Ghost's grammar for highlight.js. The words are the ones the scanner
// reserves, so `and`, `or`, `trait` and `use` read as keywords.
export default function ghostLanguage(hljs) {
  const KEYWORDS = {
    keyword:
      'and as break case class constructor continue default else export extends for from ' +
      'function if import in new or return super switch this trait use while',
    literal: 'true false null',
  }

  const SUBSTITUTION = { className: 'subst', begin: /\$\{/, end: /\}/, keywords: KEYWORDS, contains: [] }
  const TEMPLATE = {
    className: 'string',
    begin: '`',
    end: '`',
    contains: [hljs.BACKSLASH_ESCAPE, SUBSTITUTION],
  }
  const VALUES = [hljs.QUOTE_STRING_MODE, hljs.APOS_STRING_MODE, TEMPLATE, hljs.C_NUMBER_MODE]

  SUBSTITUTION.contains = VALUES

  return {
    name: 'Ghost',
    aliases: ['gs'],
    keywords: KEYWORDS,
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.C_BLOCK_COMMENT_MODE,
      ...VALUES,
      {
        begin: [/\b(?:class|trait|function|extends|new)/, /\s+/, /[A-Za-z_]\w*/],
        beginScope: { 1: 'keyword', 3: 'title' },
      },
    ],
  }
}
