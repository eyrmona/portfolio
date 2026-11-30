import { useEffect, useMemo } from 'react'
import { marked } from 'marked'
import type { Mode } from '../mode'
import { posts, postsFor, formatDate, type Post } from '../content/blog'
import './Blog.css'

type Navigate = (path: string) => void

const go = (onNavigate: Navigate, path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault()
  onNavigate(path)
}

function Meta({ post }: { post: Post }) {
  return (
    <p className="blog-meta">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.minutes} min read</span>
    </p>
  )
}

function PostItem({ post, onNavigate, heading: H = 'h3' }: { post: Post; onNavigate: Navigate; heading?: 'h2' | 'h3' }) {
  return (
    <li className="blog-item">
      <a href={post.path} onClick={go(onNavigate, post.path)}>
        <Meta post={post} />
        <H className="blog-item-title">{post.title}</H>
        {post.summary && <p className="blog-item-summary">{post.summary}</p>}
        {post.tags.length > 0 && (
          <span className="blog-tags">{post.tags.map(t => <span key={t}>{t}</span>)}</span>
        )}
        <span className="blog-item-cta">Read article <Arrow /></span>
      </a>
    </li>
  )
}

/** The latest articles on the home page. Hidden on a side with none. */
export function BlogSection({ mode, onNavigate }: { mode: Mode; onNavigate: Navigate }) {
  const list = postsFor(mode)
  if (!list.length) return null
  const latest = list.slice(0, 3)

  return (
    <section className="blog-home" id="blog" aria-labelledby="blog-home-title" key={mode}>
      <div className="blog-home-head">
        <h2 id="blog-home-title" className="blog-home-title">Latest from the blog</h2>
        <a href="/blog" className="blog-all" onClick={go(onNavigate, '/blog')}>
          {list.length > latest.length ? 'All articles' : 'Blog'} <Arrow />
        </a>
      </div>
      <ul className="blog-list">
        {latest.map(p => <PostItem key={p.slug} post={p} onNavigate={onNavigate} />)}
      </ul>
    </section>
  )
}

/** /blog: every article for the current side (or all of them if the side has none). */
export function BlogIndex({ mode, onNavigate }: { mode: Mode; onNavigate: Navigate }) {
  const forSide = postsFor(mode)
  const list = forSide.length ? forSide : posts

  useEffect(() => { document.title = 'Blog · Aimee Maroney' }, [])

  return (
    <div className="blog-page">
      <a href="/" className="cs-back" onClick={go(onNavigate, '/')}>← Home</a>
      <div className="blog-eyebrow">Writing</div>
      <h1 className="blog-page-title">Blog</h1>
      <p className="blog-page-intro">Notes on design systems, web components and building for people and AI agents alike.</p>
      <ul className="blog-list blog-list--page">
        {list.map(p => <PostItem key={p.slug} post={p} onNavigate={onNavigate} heading="h2" />)}
      </ul>
    </div>
  )
}

/** /blog/:slug */
export function BlogArticle({ post, onNavigate }: { post: Post; onNavigate: Navigate }) {
  const html = useMemo(() => marked.parse(post.body, { async: false, gfm: true }), [post.body])

  useEffect(() => {
    document.title = `${post.title} · Aimee Maroney`
    return () => { document.title = 'Aimee Maroney' }
  }, [post.title])

  // Site links inside the article use the app's router; outside links open in a new tab
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a')
    const href = a?.getAttribute('href')
    if (!a || !href || e.metaKey || e.ctrlKey || e.shiftKey) return
    if (href.startsWith('/')) { e.preventDefault(); onNavigate(href) }
    else if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noreferrer' }
  }

  return (
    <article className="blog-page blog-article">
      <a href="/blog" className="cs-back" onClick={go(onNavigate, '/blog')}>← All articles</a>
      <header className="blog-article-head">
        <Meta post={post} />
        <h1 className="blog-page-title">{post.title}</h1>
        {post.summary && <p className="blog-article-dek">{post.summary}</p>}
        {post.tags.length > 0 && <span className="blog-tags">{post.tags.map(t => <span key={t}>{t}</span>)}</span>}
      </header>
      <div className="blog-prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
      <footer className="blog-article-foot">
        <a href="/blog" onClick={go(onNavigate, '/blog')}>← All articles</a>
        <a href="/#case-study" onClick={go(onNavigate, '/#case-study')}>See the case studies <Arrow /></a>
      </footer>
    </article>
  )
}

export function NotFound({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <div className="blog-page">
      <h1 className="blog-page-title">Article not found</h1>
      <p className="blog-page-intro">It may have moved. <a href="/blog" onClick={go(onNavigate, '/blog')}>See all articles</a>.</p>
    </div>
  )
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}
