import './CaseStudyIndex.css'
import type { Mode } from '../mode'
import { designCaseStudies } from '../content/designCaseStudies'
import { uniformCover } from '../content/decks/uniform'
import menuCover from '../assets/decks/menu/menu-card.webp'

interface Props {
  mode: Mode
  onModeChange: (mode: Mode) => void
  onNavigate: (path: string) => void
}

interface Card {
  path: string
  meta: string
  title: string
  desc: string
  tags: string[]
  image?: string
}

const engineeringCaseStudies: Card[] = [
  {
    path: '/case-study/intapp',
    meta: '2022–2026 · Intapp · Design Engineering Lead',
    title: 'Uniform — Intapp Design System',
    desc: 'A framework-agnostic design system built from scratch to unify eight enterprise products on six front-end stacks, then made legible to AI.',
    tags: ['Design Tokens', 'Web Components', 'AI Tooling', 'Adoption'],
  },
  {
    path: '/case-study/cli',
    meta: '2026 · Intapp · Lead Engineer',
    title: 'create-intapp-app — CLI Scaffolding',
    desc: 'A CLI that gives every designer, PM and AI agent a correctly configured, on-system starting point, with guardrails that stop agents inventing components.',
    tags: ['CLI', 'Scaffolding', 'AI Guardrails', 'Azure DevOps'],
  },
  {
    path: '/case-study/syracuse',
    meta: '2020–2022 · Syracuse University · Full Stack Developer',
    title: 'Syracuse University Design System',
    desc: 'Unifying the visual identity of a major research university across 13 schools, dozens of departments, and over 500 web properties — each with its own team, culture, and existing tech stack.',
    tags: ['CSS Framework', 'Icon Library', 'Brand Alignment', 'Institutional Adoption'],
  },
  {
    path: '/case-study/artifact',
    meta: '2024–2025 · AppHammer / Artifact Engine · Freelance',
    title: 'Artifact Engine Design System',
    desc: 'Building a fully white-label design system for an AI-driven CMS — one token architecture that generates a completely unique brand identity for every client, from palette to Tailwind to Django.',
    tags: ['White-Label', 'AI Color Generation', 'Figma MCP', 'Tailwind'],
  },
]

// Slide-deck case studies on the design side, ahead of the long-form ones
const designDeckCards: Card[] = [
  {
    path: '/case-study/intapp',
    meta: '2022–2026 · Intapp · Design Systems Lead',
    title: 'Uniform — One Look for Eight Products',
    desc: 'The design language and foundations that unified Intapp’s product suite, carried into every product through tokens, components and AI tooling.',
    tags: ['Design Language', 'Design Tokens', 'Components', 'Adoption'],
    image: uniformCover,
  },
  {
    path: '/case-study/menu',
    meta: '2026 · Uniform Design System · Senior Design Engineer',
    title: 'Menu — One Component for Every Product',
    desc: 'Growing a basic overflow menu into one component with headers, nested lists, search and toggles, so teams stopped building their own.',
    tags: ['Component Design', 'Accessibility', 'Contribution', 'Live Demos'],
    image: menuCover,
  },
]

const designCards: Card[] = [...designDeckCards, ...designCaseStudies.map(cs => ({ path: cs.path, ...cs.card }))]

export default function CaseStudyIndex({ mode, onModeChange, onNavigate }: Props) {
  const caseStudies = mode === 'design' ? designCards : engineeringCaseStudies
  const other: Mode = mode === 'design' ? 'engineering' : 'design'

  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <section className="cs-index" id="case-study">
      <div className="cs-index-container">
        <div className="cs-index-head">
          <div>
            <div className="cs-index-eyebrow">Case Studies · {mode === 'design' ? 'Design' : 'Engineering'}</div>
            <h2 className="cs-index-heading">Selected work</h2>
          </div>
          <p className="cs-index-side">
            {caseStudies.length} case studies on the <strong>{mode}</strong> side.{' '}
            <button type="button" className="cs-index-switch" onClick={() => onModeChange(other)}>
              See the {other} side
            </button>
          </p>
        </div>
        <div className={`cs-index-grid${mode === 'design' ? ' cs-index-grid--design' : ''}`} key={mode}>
          {caseStudies.map(cs => (
            <a
              key={cs.path}
              className="cs-index-card"
              href={cs.path}
              onClick={go(cs.path)}
            >
              {cs.image && (
                <div className="cs-index-card-thumb">
                  <img src={cs.image} alt="" loading="lazy" decoding="async" />
                </div>
              )}
              <div className="cs-index-card-meta">{cs.meta}</div>
              <h3 className="cs-index-card-title">{cs.title}</h3>
              <p className="cs-index-card-desc">{cs.desc}</p>
              <div className="cs-index-card-tags">
                {cs.tags.map(t => <span key={t} className="cs-index-card-tag">{t}</span>)}
              </div>
              <span className="cs-index-card-cta">
                Read case study
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12.75 23.25C12.55 23.25 12.361 23.172 12.22 23.03C11.928 22.738 11.928 22.262 12.22 21.969L21.44 12.749H0.75C0.336 12.75 0 12.414 0 12C0 11.586 0.336 11.25 0.75 11.25H21.439L12.219 2.03C12.078 1.889 12 1.7 12 1.5C12 1.3 12.078 1.111 12.22 0.97C12.361 0.828 12.55 0.75 12.75 0.75C12.95 0.75 13.139 0.828 13.28 0.97L23.78 11.47C23.85 11.54 23.905 11.622 23.943 11.715C23.946 11.723 23.95 11.732 23.953 11.741C23.984 11.822 24 11.911 24 12C24 12.087 23.984 12.174 23.953 12.258C23.951 12.264 23.949 12.269 23.947 12.274C23.905 12.378 23.849 12.461 23.779 12.531L13.28 23.03C13.139 23.172 12.95 23.25 12.75 23.25Z" fill="currentColor"/>
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
