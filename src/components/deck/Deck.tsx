import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import './Deck.css'

export interface Slide {
  id: string
  /** Short section name shown above the title, e.g. "The problem" */
  label?: string
  title?: ReactNode
  /** Plain-text title for the slide list and screen readers when `title` isn't a string */
  name?: string
  kind?: 'cover' | 'part' | 'end'
  body?: ReactNode
}

interface DeckProps {
  title: string
  slides: Slide[]
  onNavigate: (path: string) => void
}

const slideName = (s: Slide) => s.name ?? (typeof s.title === 'string' ? s.title : s.label ?? s.id)

const readHash = (count: number) => {
  const n = Number(window.location.hash.slice(1))
  return Number.isInteger(n) && n >= 1 && n <= count ? n - 1 : 0
}

// Keys inside these belong to the control, not to the deck
const OWNS_KEYS = 'input, textarea, select, [contenteditable], uds-menu, uds-overflow-menu, [data-deck-keys]'

/**
 * A case study told one slide at a time, pinned inside the site frame below the top bar.
 * Each slide has its own link (#n). Arrow keys, swipes and the bottom bar move between slides.
 */
export default function Deck({ title, slides, onNavigate }: DeckProps) {
  const [index, setIndex] = useState(() => readHash(slides.length))
  const stageRef = useRef<HTMLDivElement>(null)
  const slideRef = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const last = slides.length - 1

  const go = useCallback((i: number) => {
    setIndex(Math.max(0, Math.min(last, i)))
  }, [last])

  // The page behind the deck doesn't scroll while it's open
  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.classList.add('has-deck')
    return () => document.body.classList.remove('has-deck')
  }, [])

  // Keep the slide number in the address so each slide can be linked
  useEffect(() => {
    const url = `${window.location.pathname}#${index + 1}`
    if (window.location.hash !== `#${index + 1}`) window.history.replaceState(window.history.state, '', url)
    stageRef.current?.scrollTo(0, 0)
    const el = slideRef.current
    el?.dispatchEvent(new CustomEvent('deck-slide-shown', { bubbles: true }))
  }, [index])

  useEffect(() => {
    const onHash = () => setIndex(readHash(slides.length))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [slides.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return
      const t = e.target as Element | null
      if (t?.closest?.(OWNS_KEYS)) return
      if (document.querySelector('.drawer--open, .deck-lightbox')) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(index + 1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(index - 1)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(last)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go, last])

  const onTouchStart = (e: React.TouchEvent) => {
    if ((e.target as Element).closest('[data-no-swipe]')) { touch.current = null; return }
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1))
  }

  const slide = slides[index]
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div className="deck">
      <div className="deck-head">
        <a
          href="/#case-study"
          className="deck-head-back"
          onClick={(e) => { e.preventDefault(); onNavigate('/#case-study') }}
        >
          <ArrowLeft />
          <span>Case studies</span>
        </a>
        <p className="deck-head-title">{title}</p>
        <p className="deck-head-count" aria-hidden="true">
          {pad(index + 1)} <span>/ {pad(slides.length)}</span>
        </p>
      </div>

      <div className="deck-stage" ref={stageRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <section
          key={slide.id}
          ref={slideRef}
          className={`sl${slide.kind ? ` sl--${slide.kind}` : ''}`}
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}: ${slideName(slide)}`}
        >
          {(slide.label || slide.title) && (
            <header className="sl-head">
              {slide.label && <p className="sl-label">{slide.label}</p>}
              {slide.title && (slide.kind === 'cover' ? <h1 className="sl-title">{slide.title}</h1> : <h2 className="sl-title">{slide.title}</h2>)}
            </header>
          )}
          {slide.body}
        </section>
      </div>

      <p className="sr-only" aria-live="polite">{`Slide ${index + 1} of ${slides.length}: ${slideName(slide)}`}</p>

      <nav className="deck-foot" aria-label="Slides">
        <button type="button" className="deck-step" onClick={() => go(index - 1)} disabled={index === 0}>
          <ArrowLeft />
          <span>Prev</span>
        </button>
        <ol className="deck-dots">
          {slides.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                className="deck-dot"
                aria-current={i === index ? 'step' : undefined}
                aria-label={`Slide ${i + 1}: ${slideName(s)}`}
                data-done={i < index || undefined}
                onClick={() => go(i)}
              />
            </li>
          ))}
        </ol>
        <p className="deck-foot-count" aria-hidden="true">{index + 1} / {slides.length}</p>
        <button type="button" className="deck-step deck-step--next" onClick={() => go(index + 1)} disabled={index === last}>
          <span>Next</span>
          <ArrowRight />
        </button>
      </nav>
    </div>
  )
}

const iconProps = {
  width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
}

export function ArrowLeft() {
  return <svg {...iconProps}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
}

export function ArrowRight() {
  return <svg {...iconProps}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}
