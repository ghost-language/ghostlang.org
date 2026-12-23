import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import remarkMath from 'remark-math'
import GithubSlugger from 'github-slugger'
import { common } from 'lowlight'
import rehypeHighlight from 'rehype-highlight'
import ghostLanguage from './src/lib/ghost-language.js'
import { defineDocumentType, makeSource} from 'contentlayer/source-files'

// The headings of a document, for the list beside it. Code is taken out first:
// a comment in a shell snippet starts with `#` too.
function headingsOf(raw) {
  const slugger = new GithubSlugger()

  return Array.from(
    raw.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^(?<flag>#{1,6})\s+(?<content>.+)$/gm)
  ).map(({ groups: { flag, content } }) => ({
    level: flag.length,
    text: content.replace(/`/g, ''),
    slug: slugger.slug(content.replace(/`/g, '')),
  }))
}

// How long each paragraph is, in words. It is what the bars beside a document
// are drawn from, so no two documents have the same ones.
function paragraphsOf(raw) {
  return raw
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.split(/\s+/).filter(Boolean).length)
    .filter(Boolean)
}

export const Doc = defineDocumentType(() => ({
  name: 'Doc',
  filePathPattern: 'docs/**/*.mdx',
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    section: { type: 'string', required: true },
  },
  computedFields: {
    headings: { type: 'json', resolve: (doc) => headingsOf(doc.body.raw) },
    paragraphs: { type: 'json', resolve: (doc) => paragraphsOf(doc.body.raw) },
    slug: { type: 'string', resolve: (doc) => doc._raw.sourceFileName.replace('.mdx', '') },
    url: { type: 'string', resolve: (doc) => `/docs/${doc._raw.sourceFileName.replace('.mdx', '')}` },
  }
}))

export const Navigation = defineDocumentType(() => ({
  name: 'Navigation',
  contentType: 'data',
  filePathPattern: 'navigation.json',
  fields: {
    links: { type: 'json', required: true },
  },
  isSingleton: true
}))

export const Post = defineDocumentType(() => ({
  name: 'Post',
  contentType: 'mdx',
  filePathPattern: 'posts/**/*.mdx',
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
    summary: { type: 'mdx', required: true },
    version: { type: 'string', required: false },
  },
  computedFields: {
    headings: { type: 'json', resolve: (post) => headingsOf(post.body.raw) },
    paragraphs: { type: 'json', resolve: (post) => paragraphsOf(post.body.raw) },
    url: { type: 'string', resolve: (post) => `/blog/${post._raw.flattenedPath.split('/')[1]}` },
    slug: { type: 'string', resolve: (post) => post._raw.flattenedPath.split('/')[1] },
  }
}))

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Doc, Navigation, Post],
  mdx: {
    remarkPlugins: [remarkGfm, remarkMath],
    // The documents tag Ghost code as TypeScript, which is what GitHub can
    // highlight. Here the tag means Ghost.
    rehypePlugins: [
      [rehypeHighlight, { languages: { ...common, typescript: ghostLanguage } }],
      rehypeSlug,
    ],
  }
})