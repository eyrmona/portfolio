import { useEffect, useRef, useState } from 'react'
import type { Mode } from '../mode'
import type { DesignCaseStudyData, Figure } from '../content/designCaseStudies'
import './CaseStudy.css'
import './CaseStudyIndex.css'
import './DesignCaseStudy.css'

interface Props {
  data: DesignCaseStudyData
  onNavigate: (path: string) => void
  onModeChange: (mode: Mode) => void
}

export default function DesignCaseStudy({ data, onNavigate, onModeChange }: Props) {
  const [lightbox, setLightbox] = useState<Figure | null>(null)

  return (
    <article className="case-study dcs" id="case-study">
      <div className="dcs-container">
        <a href="/#case-study" className="cs-back" onClick={(e) => { e.preventDefault(); onNavigate('/#case-study') }}>
          <ArrowLeft />
          All Case Studies
        </a>

        <SideSwitch current="design" hasOtherSide={data.hasEngineeringSide} onModeChange={onModeChange} />

        <header className="cs-header dcs-header">
          <div className="cs-eyebrow">{data.eyebrow}</div>
          <h2 className="cs-title">{data.title}</h2>
          <p className="cs-subtitle">{data.subtitle}</p>
          <div className="cs-meta-row">
            {data.meta.map(m => (
              <div className="cs-meta-item" key={m.label}>
                <span className="cs-meta-label">{m.label}</span>
                <span className="cs-meta-value">{m.value}</span>
              </div>
            ))}
          </div>
        </header>

        {data.cover && (
          <div className="dcs-cover">
            <FigureView figure={data.cover} onOpen={setLightbox} />
          </div>
        )}

        {data.sections.map((s, i) => (
          <section className="dcs-section" id={s.id} key={s.id}>
            <div className="dcs-section-text">
              <div className="cs-section-label">{String(i + 1).padStart(2, '0')} / {s.label}</div>
              <h3>{s.title}</h3>
              {s.body.map((p, j) => <p key={j}>{p}</p>)}
              {s.bullets && (
                <ul className="dcs-bullets">
                  {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              )}
            </div>
            {s.figures && (
              <div className="dcs-figures">
                {s.figures.map((f, j) => <FigureView key={j} figure={f} onOpen={setLightbox} />)}
              </div>
            )}
            {s.link && (
              <div className="cs-deep-dive-banner dcs-link">
                <div className="cs-deep-dive-banner-text">
                  <strong>{s.link.heading}</strong>
                  <span>{s.link.text}</span>
                </div>
                <a
                  href={s.link.path}
                  className="cs-deep-dive-btn"
                  onClick={(e) => { e.preventDefault(); onNavigate(s.link!.path) }}
                >
                  {s.link.label}
                  <ArrowRight />
                </a>
              </div>
            )}
          </section>
        ))}

        <SideSwitch current="design" hasOtherSide={data.hasEngineeringSide} onModeChange={onModeChange} footer />
      </div>

      {lightbox && <Lightbox figure={lightbox} onClose={() => setLightbox(null)} />}
    </article>
  )
}

function FigureView({ figure, onOpen }: { figure: Figure; onOpen: (f: Figure) => void }) {
  const { src, alt, caption, frame = 'plain', size = 'full' } = figure
  const scrolls = frame === 'browser-scroll' || frame === 'phone-scroll' || frame === 'wide-scroll'
  const img = <img src={src} alt={alt} loading="lazy" decoding="async" />

  return (
    <figure className={`dcs-figure dcs-figure--${size}`}>
      <div className={`dcs-frame dcs-frame--${frame}`}>
        {(frame === 'browser' || frame === 'browser-scroll') && (
          <div className="dcs-browser-bar" aria-hidden="true"><span /><span /><span /></div>
        )}
        {scrolls ? (
          <div className="dcs-scroll" tabIndex={0} role="region" aria-label={`${alt} (scrollable)`}>{img}</div>
        ) : (
          <button type="button" className="dcs-zoom" onClick={() => onOpen(figure)} aria-label={`View larger: ${alt}`}>
            {img}
          </button>
        )}
      </div>
      {(caption || scrolls) && (
        <figcaption>
          {caption && <span>{caption}</span>}
          {scrolls && (
            <button type="button" className="dcs-expand" onClick={() => onOpen(figure)}>
              View full size
            </button>
          )}
        </figcaption>
      )}
    </figure>
  )
}

function Lightbox({ figure, onClose }: { figure: Figure; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  return (
    <div className="dcs-lightbox" role="dialog" aria-modal="true" aria-label={figure.alt} onClick={onClose}>
      <button ref={closeRef} type="button" className="dcs-lightbox-close" onClick={onClose} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
          <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
        </svg>
      </button>
      <div className="dcs-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <img src={figure.src} alt={figure.alt} />
        {figure.caption && <p>{figure.caption}</p>}
      </div>
    </div>
  )
}

/** Tells the reader which side they're on and lets them flip to the other one. */
export function SideSwitch({
  current,
  hasOtherSide = true,
  onModeChange,
  footer = false,
}: {
  current: Mode
  hasOtherSide?: boolean
  onModeChange: (mode: Mode) => void
  footer?: boolean
}) {
  const other: Mode = current === 'design' ? 'engineering' : 'design'
  const label = current === 'design' ? 'Design' : 'Engineering'
  const otherLabel = other === 'design' ? 'design' : 'engineering'

  return (
    <div className={`cs-side${footer ? ' cs-side--footer' : ''}`}>
      <span className="cs-side-current">
        <span className="cs-side-dot" aria-hidden="true" />
        {hasOtherSide ? `You're viewing the ${label} side` : 'Design-only project'}
      </span>
      {hasOtherSide && (
        <button
          type="button"
          className="cs-side-btn"
          onClick={() => { onModeChange(other); window.scrollTo({ top: 0 }) }}
        >
          See the {otherLabel} side
          <ArrowRight />
        </button>
      )}
    </div>
  )
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12.75 23.25C12.55 23.25 12.361 23.172 12.22 23.03C11.928 22.738 11.928 22.262 12.22 21.969L21.44 12.749H0.75C0.336 12.75 0 12.414 0 12C0 11.586 0.336 11.25 0.75 11.25H21.439L12.219 2.03C12.078 1.889 12 1.7 12 1.5C12 1.3 12.078 1.111 12.22 0.97C12.361 0.828 12.55 0.75 12.75 0.75C12.95 0.75 13.139 0.828 13.28 0.97L23.78 11.47C23.85 11.54 23.905 11.622 23.943 11.715C23.946 11.723 23.95 11.732 23.953 11.741C23.984 11.822 24 11.911 24 12C24 12.087 23.984 12.174 23.953 12.258C23.951 12.264 23.949 12.269 23.947 12.274C23.905 12.378 23.849 12.461 23.779 12.531L13.28 23.03C13.139 23.172 12.95 23.25 12.75 23.25Z" fill="currentColor"/>
    </svg>
  )
}

function ArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M12.75 23.25C12.55 23.25 12.361 23.172 12.22 23.03C11.928 22.738 11.928 22.262 12.22 21.969L21.44 12.749H0.75C0.336 12.75 0 12.414 0 12C0 11.586 0.336 11.25 0.75 11.25H21.439L12.219 2.03C12.078 1.889 12 1.7 12 1.5C12 1.3 12.078 1.111 12.22 0.97C12.361 0.828 12.55 0.75 12.75 0.75C12.95 0.75 13.139 0.828 13.28 0.97L23.78 11.47C23.85 11.54 23.905 11.622 23.943 11.715C23.946 11.723 23.95 11.732 23.953 11.741C23.984 11.822 24 11.911 24 12C24 12.087 23.984 12.174 23.953 12.258C23.951 12.264 23.949 12.269 23.947 12.274C23.905 12.378 23.849 12.461 23.779 12.531L13.28 23.03C13.139 23.172 12.95 23.25 12.75 23.25Z" fill="currentColor"/>
    </svg>
  )
}
