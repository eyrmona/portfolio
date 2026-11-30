import type { Mode } from '../mode'

/* Blog articles live as Markdown files in ./blog, each with a small
   front-matter header (see ./blog/README.md). The file name is the slug. */

export interface Post {
  slug: string
  path: string
  title: string
  date: string
  side: Mode | 'both'
  summary: string
  tags: string[]
  body: string
  minutes: number
}

const files = import.meta.glob('./blog/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parse(file: string, raw: string): Post | null {
  const slug = file.replace(/^.*\/|\.md$/g, '')
  if (slug.startsWith('_') || slug.toLowerCase() === 'readme') return null

  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  for (const line of (match?.[1] ?? '').split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  const body = match ? match[2] : raw
  const side = meta.side === 'design' || meta.side === 'engineering' ? meta.side : 'both'

  return {
    slug,
    path: `/blog/${slug}`,
    title: meta.title || slug,
    date: meta.date || '',
    side,
    summary: meta.summary || '',
    tags: meta.tags ? meta.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    body,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 230)),
  }
}

export const posts: Post[] = Object.entries(files)
  .map(([file, raw]) => parse(file, raw))
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.date.localeCompare(a.date))

export const postBySlug: Record<string, Post> = Object.fromEntries(posts.map(p => [p.slug, p]))

export const postsFor = (mode: Mode) => posts.filter(p => p.side === mode || p.side === 'both')

export function formatDate(date: string) {
  const d = new Date(`${date}T12:00:00`)
  return Number.isNaN(d.getTime()) ? date : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
