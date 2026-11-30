import { useEffect, useState, type ReactNode } from 'react'
import type { Mode } from '../mode'
import { postsFor } from '../content/blog'
import './Frame.css'

interface FrameProps {
  mode: Mode
  onModeChange: (mode: Mode) => void
  onNavigate: (path: string) => void
  children: ReactNode
}

const EMAIL = 'mailto:aimee.maroney@gmail.com'
const LINKEDIN = 'https://linkedin.com/in/aimeemaroney'

/**
 * The ruled site frame: a left rail (home, menu, case studies, top),
 * the page in the middle, and a right rail (contact links and the
 * Design / Engineering switch). Below 900px the left rail becomes a top bar.
 */
export default function Frame({ mode, onModeChange, onNavigate, children }: FrameProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const close = () => setDrawerOpen(false)
  // The blog link shows on a side once it has at least one article
  const hasBlog = postsFor(mode).length > 0

  const goTo = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(path)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <>
      <div className="frame-chrome" aria-hidden="true" />

      <div className="frame">
        <header className="rail rail--left">
          <div className="rail-inner">
            <a href="/" className="rail-cell rail-home" aria-label="Aimee Maroney, home" onClick={goTo('/')}>
              <Crown />
            </a>

            <button
              type="button"
              className="rail-cell rail-btn rail-menu--compact"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menu"
              aria-expanded={drawerOpen}
              aria-controls="site-menu"
            >
              <MenuIcon />
              <span className="rail-label">menu</span>
            </button>

            <a href="/#case-study" className="rail-cell rail-cell--grow" onClick={goTo('/#case-study')}>
              <span className="rail-vertical">Case Studies</span>
            </a>

            <button
              type="button"
              className="rail-cell rail-btn rail-cell--end"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUpIcon />
              <span className="rail-label">top</span>
            </button>
          </div>
        </header>

        <main className="frame-main">
          <div className="frame-bar">
            <a href="/" className="frame-bar-id" onClick={goTo('/')}>
              <strong>Aimee Maroney</strong>
              <span>Portfolio / {mode === 'design' ? 'Design' : 'Engineering'}</span>
            </a>
            <ModeSwitcher mode={mode} onChange={onModeChange} />
          </div>
          {children}
        </main>

        <aside className="rail rail--right" aria-label="Menu and contact">
          <div className="rail-inner">
            <button
              type="button"
              className="rail-cell rail-btn rail-menu"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menu"
              aria-expanded={drawerOpen}
              aria-controls="site-menu"
            >
              <MenuIcon />
              <span className="rail-label">menu</span>
            </button>

            <div className="rail-cell rail-cell--grow" aria-hidden="true" />

            {hasBlog && (
              <a href="/blog" className="rail-cell rail-btn" onClick={goTo('/blog')}>
                <PenIcon />
                <span className="rail-label">blog</span>
              </a>
            )}
            <a href={EMAIL} className="rail-cell rail-btn">
              <MailIcon />
              <span className="rail-label">contact</span>
            </a>
            <a href={LINKEDIN} className="rail-cell rail-btn" target="_blank" rel="noreferrer">
              <LinkedInIcon />
              <span className="rail-label">linkedin</span>
            </a>
            <a href="/resume" className="rail-cell rail-btn rail-cell--end" onClick={goTo('/resume')}>
              <DocIcon />
              <span className="rail-label">résumé</span>
            </a>
          </div>
        </aside>
      </div>

      <div className={`drawer-overlay${drawerOpen ? ' drawer-overlay--open' : ''}`} onClick={close} aria-hidden="true" />

      <div
        id="site-menu"
        className={`drawer${drawerOpen ? ' drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="drawer-header">
          <span className="drawer-title">Menu</span>
          <button className="drawer-close" onClick={close} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <ul className="drawer-links">
          <li><a href="/" onClick={(e) => { goTo('/')(e); close() }}>Home</a></li>
          <li><a href="/#case-study" onClick={(e) => { goTo('/#case-study')(e); close() }}>Case Studies</a></li>
          {(mode === 'design' ? DESIGN_LINKS : ENGINEERING_LINKS).map(link => (
            <li key={link.path} className="drawer-sub">
              <a href={link.path} onClick={(e) => { goTo(link.path)(e); close() }}>{link.label}</a>
            </li>
          ))}
          {hasBlog && <li><a href="/blog" onClick={(e) => { goTo('/blog')(e); close() }}>Blog</a></li>}
          <li><a href="/resume" onClick={(e) => { goTo('/resume')(e); close() }}>Résumé</a></li>
          <li><a href={LINKEDIN} target="_blank" rel="noreferrer" onClick={close}>LinkedIn</a></li>
          <li><a href={EMAIL} onClick={close}>Contact</a></li>
        </ul>
      </div>
    </>
  )
}

// Case study links in the menu follow the current mode
const DESIGN_LINKS = [
  { path: '/case-study/intapp', label: 'Uniform' },
  { path: '/case-study/menu', label: 'Menu' },
  { path: '/case-study/helm', label: 'Helm CFO' },
  { path: '/case-study/artifact', label: 'AppHammer' },
  { path: '/case-study/syracuse', label: 'Syracuse University' },
]

const ENGINEERING_LINKS = [
  { path: '/case-study/intapp', label: 'Uniform' },
  { path: '/case-study/cli', label: 'create-intapp-app' },
  { path: '/case-study/syracuse', label: 'Syracuse University' },
  { path: '/case-study/artifact', label: 'Artifact Engine' },
]

const MODES: { value: Mode; label: string }[] = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
]

function ModeSwitcher({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <div className="mode-switch" role="group" aria-label="Show work for">
      {MODES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className="mode-switch-option"
          aria-pressed={mode === value}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/* ── Icons: one 24px grid, 1.5 stroke ── */
const iconProps = {
  width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const, 'aria-hidden': true,
}

function MenuIcon() {
  return <svg {...iconProps}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}

function ArrowUpIcon() {
  return <svg {...iconProps}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
}

function MailIcon() {
  return <svg {...iconProps}><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 7 8.5 6.5L20.5 7" /></svg>
}

function LinkedInIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M8 10.5V17M8 7.25v.01M12 17v-6.5M12 13.5c0-1.8 1.1-3 2.6-3S17 11.6 17 13.3V17" />
    </svg>
  )
}

function DocIcon() {
  return (
    <svg {...iconProps}>
      <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5L14 3Z" />
      <path d="M14 3v4.5h4.5M9 12h6M9 15.5h6" />
    </svg>
  )
}

function PenIcon() {
  return (
    <svg {...iconProps}>
      <path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5Z" />
      <path d="M13 7l4 4M13 19.5h6.5" />
    </svg>
  )
}

function CloseIcon() {
  return <svg {...iconProps}><path d="M6 6l12 12M18 6 6 18" /></svg>
}

function Crown() {
  return (
    <svg className="rail-crown" viewBox="0 0 98 75" fill="none" aria-hidden="true">
      <path d="M48.8356 0L3.10181 62.162H8.4907L48.8356 7.98843L88.7268 62.1094H95.0081L48.8356 0Z" fill="var(--color-accent)"/>
      <path d="M49.0549 29.7334L43.8335 34.9548L49.0549 40.1762L54.2763 34.9548L49.0549 29.7334Z" fill="var(--color-accent)"/>
      <path d="M93.8304 68.6157H4.27946V73.8518H93.8304V68.6157Z" fill="currentColor"/>
      <path d="M48.9715 52.2939L97.4382 2.81926L97.573 62.0947L92.7761 62.0976V57.329H92.8064L92.739 14.4999L50.9353 57.1747L48.9715 59.1875L5.2029 13.7616L4.93434 57.329H4.96364V62.1581L0.16774 62.162L0.570084 2.08098L48.9715 52.2939Z" fill="currentColor"/>
    </svg>
  )
}
