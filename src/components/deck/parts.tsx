import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from './Deck'

/* Building blocks for slides. Everything sits on the site's ruled grid:
   1px rules, square corners, mono labels, the theme's accent. */

/** Text on the left, a picture or live demo on the right. Stacks on phones. */
export function Split({ children, weight = 'even' }: { children: ReactNode; weight?: 'even' | 'text' | 'media' }) {
  return <div className={`sl-split sl-split--${weight}`}>{children}</div>
}

export function Stack({ children, gap = 'md' }: { children: ReactNode; gap?: 'sm' | 'md' | 'lg' }) {
  return <div className={`sl-stack sl-stack--${gap}`}>{children}</div>
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="sl-lead">{children}</p>
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="sl-text">{children}</p>
}

export function Sub({ children }: { children: ReactNode }) {
  return <h3 className="sl-sub">{children}</h3>
}

/** The decks' em-dash lists */
export function Dashes({ items }: { items: ReactNode[] }) {
  return (
    <ul className="sl-dashes">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  )
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="sl-chips">
      {items.map(c => <li key={c}>{c}</li>)}
    </ul>
  )
}

/** Labelled facts in ruled cells (role, team, duties…) */
export function Facts({ items, cols = 3 }: { items: { label: string; value: ReactNode }[]; cols?: number }) {
  return (
    <dl className="sl-cells sl-facts" style={{ '--cols': cols } as React.CSSProperties}>
      {items.map(f => (
        <div key={f.label} className="sl-cell">
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Big numbers in ruled cells */
export function Stats({ items, cols }: { items: { value: string; label: ReactNode }[]; cols?: number }) {
  return (
    <dl className="sl-cells sl-stats" style={{ '--cols': cols ?? items.length } as React.CSSProperties}>
      {items.map((s, i) => (
        <div key={i} className="sl-cell">
          <dt>{s.value}</dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export interface CellItem {
  n?: string
  title: ReactNode
  meta?: ReactNode
  text?: ReactNode
  /** Marks the card as ruled out */
  blocked?: boolean
}

/** Numbered or titled cards in ruled cells */
export function Cells({ items, cols }: { items: CellItem[]; cols?: number }) {
  return (
    <ol className="sl-cells sl-cards" style={{ '--cols': cols ?? items.length } as React.CSSProperties}>
      {items.map((c, i) => (
        <li key={i} className={`sl-cell${c.blocked ? ' sl-cell--blocked' : ''}`}>
          {c.n && <span className="sl-card-n">{c.n}</span>}
          <strong className="sl-card-title">{c.title}</strong>
          {c.meta && <span className="sl-card-meta">{c.meta}</span>}
          {c.text && <span className="sl-card-text">{c.text}</span>}
          {c.blocked && (
            <span className="sl-blocked" role="img" aria-label="Not a fit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" /><path d="M5.3 5.3l13.4 13.4" />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

/** A bordered panel with a caption strip, for pictures and live demos */
export function Panel({ caption, children, live, flush, className = '' }: {
  caption?: ReactNode; children: ReactNode; live?: boolean
  /** No padding around the demo, for app replicas that fill the panel */
  flush?: boolean
  className?: string
}) {
  return (
    <figure className={`sl-panel${live ? ' sl-panel--live' : ''}${flush ? ' sl-panel--flush' : ''} ${className}`}>
      <div className="sl-panel-body" data-no-swipe={live || undefined}>{children}</div>
      {caption && (
        <figcaption className="sl-panel-cap">
          {live && <span className="sl-live-dot">Live</span>}
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}

export interface Shot {
  src: string
  alt: string
  caption?: string
}

/** A screenshot that opens full size */
export function Picture({ shot, fit = 'contain' }: { shot: Shot; fit?: 'contain' | 'cover' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Panel caption={shot.caption}>
        <button type="button" className={`sl-zoom sl-zoom--${fit}`} onClick={() => setOpen(true)} aria-label={`View larger: ${shot.alt}`}>
          <img src={shot.src} alt={shot.alt} decoding="async" />
          <ZoomIcon />
        </button>
      </Panel>
      {open && <Lightbox shot={shot} onClose={() => setOpen(false)} />}
    </>
  )
}

/** Several pictures in one panel. Rotates on its own until you take over. */
export function Gallery({ shots, label }: { shots: Shot[]; label: string }) {
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [userMoved, setUserMoved] = useState(false)

  useEffect(() => {
    if (paused || userMoved || open || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setAt(a => (a + 1) % shots.length), 4000)
    return () => clearInterval(t)
  }, [paused, userMoved, open, shots.length])

  const move = (i: number) => { setUserMoved(true); setAt((i + shots.length) % shots.length) }
  const shot = shots[at]

  return (
    <>
      <figure
        className="sl-panel sl-gallery"
        aria-roledescription="carousel"
        aria-label={label}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="sl-panel-body" data-no-swipe>
          <button type="button" className="sl-zoom" onClick={() => setOpen(true)} aria-label={`View larger: ${shot.alt}`}>
            {shots.map((s, i) => (
              <img key={s.src} src={s.src} alt={i === at ? s.alt : ''} aria-hidden={i !== at || undefined} className={i === at ? 'is-on' : ''} decoding="async" />
            ))}
            <ZoomIcon />
          </button>
        </div>
        <figcaption className="sl-gallery-bar">
          <button type="button" className="sl-gallery-step" onClick={() => move(at - 1)} aria-label="Previous picture"><ArrowLeft /></button>
          <span className="sl-gallery-cap" aria-live="polite">
            <span className="sl-gallery-n">{at + 1}/{shots.length}</span> {shot.caption ?? shot.alt}
          </span>
          <button type="button" className="sl-gallery-step" onClick={() => move(at + 1)} aria-label="Next picture"><ArrowRight /></button>
        </figcaption>
      </figure>
      {open && <Lightbox shot={shot} onClose={() => setOpen(false)} />}
    </>
  )
}

export function Lightbox({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close() }
      else if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus({ preventScroll: true })
    }
  }, [close])

  return (
    <div className="deck-lightbox" role="dialog" aria-modal="true" aria-label={shot.alt} onClick={close}>
      <img src={shot.src} alt={shot.alt} onClick={e => e.stopPropagation()} />
      <button ref={closeRef} type="button" className="deck-lightbox-close" onClick={close} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  )
}

function ZoomIcon() {
  return (
    <span className="sl-zoom-icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
      </svg>
    </span>
  )
}

/** A static terminal window: a recorded command and its output */
export function Term({ title = 'zsh', lines, label }: { title?: string; lines: ReactNode[]; label: string }) {
  return (
    <div className="term" role="img" aria-label={label}>
      <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
      <div className="term-body" aria-hidden="true">
        {lines.map((l, i) => <div key={i}>{l === '' ? ' ' : l}</div>)}
      </div>
    </div>
  )
}

/** Closing slide: where to go next */
export function EndLinks({ links, onNavigate }: {
  links: { label: string; text: string; path: string; external?: boolean }[]
  onNavigate: (path: string) => void
}) {
  return (
    <ul className="sl-cells sl-end-links" style={{ '--cols': links.length } as React.CSSProperties}>
      {links.map(l => (
        <li key={l.path} className="sl-cell">
          <a
            href={l.path}
            onClick={l.external ? undefined : (e) => { e.preventDefault(); onNavigate(l.path) }}
          >
            <strong>{l.label}</strong>
            <span>{l.text}</span>
            <ArrowRight />
          </a>
        </li>
      ))}
    </ul>
  )
}
