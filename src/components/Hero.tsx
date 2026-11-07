import './Hero.css'
import type { Mode } from '../mode'
import featureDesign from '../assets/work/ia-jupiter.webp'
import sideDesign from '../assets/work/helm-direction.webp'
import featureEngineering from '../assets/uds/storybook-packages.png'
import sideEngineering from '../assets/uds/tokens-palette.png'

interface Item { title: string; text: string; link?: { label: string; path: string } }
interface Shot { src: string; alt: string; caption: string; link: { label: string; path: string } }

interface HomeContent {
  side: string
  ticker: string[]
  count: string
  intro: { title: string; role: string; body: string[] }
  feature: Shot
  aside: Shot
  listTitle: string
  list: Item[]
}

const CONTENT: Record<Mode, HomeContent> = {
  design: {
    side: 'Design',
    ticker: [
      'Design systems', 'Product design', 'Figma', 'Component design', 'Design tokens',
      'Interaction design', 'Prototyping', 'Accessibility', 'Documentation', 'Governance',
    ],
    count: '4 case studies',
    intro: {
      title: 'Hi, I’m Aimee.',
      role: 'Design systems + product design',
      body: [
        'I’m a product designer, and design systems are where I do my best work. Foundations, ' +
          'component libraries, the patterns teams reach for every day: that’s my corner of the world.',
        'Most projects start out messy. There’s a real workflow, plenty of edge cases, and a few teams ' +
          'who’ve each solved the same problem their own way. I like sitting with that mess until it ' +
          'turns into one clear, accessible pattern everyone can use.',
        'And I stick around after launch. A system only stays consistent if someone looks after it, so ' +
          'I set up the documentation and governance that keep it healthy as the product grows.',
      ],
    },
    feature: {
      src: featureDesign,
      alt: 'AI assistant chat returning a table of potential acquisitions',
      caption: 'Intapp: an AI assistant returning structured results in a system table.',
      link: { label: 'Read the Intapp case study', path: '/case-study/intapp' },
    },
    aside: {
      src: sideDesign,
      alt: 'Helm style tile with typography, color scales and components',
      caption: 'Helm CFO style tile: type, color scales, and core components.',
      link: { label: 'Read', path: '/case-study/helm' },
    },
    listTitle: 'What I do',
    list: [
      {
        title: 'Design systems',
        text: 'Foundations, tokens and components that teams actually want to use.',
        link: { label: 'Intapp', path: '/case-study/intapp' },
      },
      {
        title: 'Product design',
        text: 'Complicated, real-world workflows turned into screens that make sense.',
        link: { label: 'Helm CFO', path: '/case-study/helm' },
      },
      {
        title: 'Accessibility',
        text: 'Contrast, focus and keyboard support planned in from the start, not patched on later.',
      },
      {
        title: 'Documentation & governance',
        text: 'Guidelines and a contribution process that keep the system consistent as it grows.',
        link: { label: 'UDS deep dive', path: '/case-study/intapp/deep-dive' },
      },
    ],
  },
  engineering: {
    side: 'Engineering',
    ticker: [
      'Web components', 'Stencil', 'React', 'Angular', 'TypeScript', 'SCSS',
      'Design tokens', 'Monorepo', 'CI/CD', 'AI tooling',
    ],
    count: '3 case studies',
    intro: {
      title: 'Hi, I’m Aimee.',
      role: 'Design system engineering',
      body: [
        'On this side of my work, I’m the one turning the design system into code that ships.',
        'I build token pipelines, component libraries that work in React, Angular and plain web ' +
          'components, and the tooling that helps teams stay on-system without having to think about it.',
        'I also care about the less glamorous parts: monorepo setup, CI/CD, and lately AI-powered ' +
          'tools that take the busywork out of using a system.',
      ],
    },
    feature: {
      src: featureEngineering,
      alt: 'Uniform Storybook showing how to use the web components in Angular',
      caption: 'Uniform Storybook: one Stencil codebase published for Web Components, React, and React-Next.',
      link: { label: 'Read the Uniform case study', path: '/case-study/intapp' },
    },
    aside: {
      src: sideEngineering,
      alt: 'Uniform token palette in Storybook',
      caption: 'Token layers in Storybook: global, semantic, and component.',
      link: { label: 'Read', path: '/case-study/intapp/deep-dive' },
    },
    listTitle: 'What I build',
    list: [
      {
        title: 'Component libraries',
        text: 'Authored once in Stencil, published as web components, React and React-Next packages.',
        link: { label: 'UDS deep dive', path: '/case-study/intapp/deep-dive' },
      },
      {
        title: 'Design tokens',
        text: 'Global, semantic and component layers, so switching light and dark mode is a variable swap.',
      },
      {
        title: 'Quality gates',
        text: 'Unit tests for every component, with coverage tracked in Storybook and enforced in CI.',
      },
      {
        title: 'Developer tooling',
        text: 'create-intapp-app, a CLI that starts new projects with the system already wired in.',
        link: { label: 'CLI deep dive', path: '/case-study/intapp/cli' },
      },
    ],
  },
}

interface HeroProps {
  mode: Mode
  onModeChange: (mode: Mode) => void
  onNavigate: (path: string) => void
}

export default function Hero({ mode, onModeChange, onNavigate }: HeroProps) {
  const c = CONTENT[mode]
  const other: Mode = mode === 'design' ? 'engineering' : 'design'

  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <section className="home" id="about">
      <div className="home-side">

        <div className="home-cell home-mark">
          <AimLogo className="hero-logo" />
        </div>

        <figure className="home-cell home-aside" key={`aside-${mode}`}>
          <a href={c.aside.link.path} onClick={go(c.aside.link.path)} className="home-aside-img">
            <img src={c.aside.src} alt={c.aside.alt} loading="lazy" decoding="async" />
          </a>
          <figcaption>{c.aside.caption}</figcaption>
        </figure>

        <a href="mailto:aimee.maroney@gmail.com" className="home-cell home-mail">
          <span>aimee.maroney@gmail.com</span>
          <span className="home-mail-cta">Email</span>
        </a>
      </div>

      <div className="home-center">
        <header className="home-mast">
          <h1 className="home-name">Aimee Maroney</h1>
          <p className="home-ticker">{c.ticker.join('  ·  ')}</p>
          <div className="home-status">
            <p>
              You’re on the <strong>{c.side.toLowerCase()}</strong> side.{' '}
              <button type="button" className="home-switch" onClick={() => onModeChange(other)}>
                See the {other} side
              </button>
            </p>
            <a href="/#case-study" onClick={go('/#case-study')}>{c.count}</a>
          </div>
        </header>

        {/* Keyed by mode so the content fades in on each switch */}
        <div className="home-body" key={mode}>
          <div className="home-intro">
            <h2>{c.intro.title}</h2>
            <p className="home-role">{c.intro.role}</p>
            {c.intro.body.map((p, i) => <p key={i}>{p}</p>)}
            <div className="home-actions">
              <a href="/#case-study" className="btn-primary" onClick={go('/#case-study')}>See my work</a>
              <a href="mailto:aimee.maroney@gmail.com" className="btn-secondary">Say hello</a>
            </div>
          </div>

          <figure className="home-feature">
            <a href={c.feature.link.path} onClick={go(c.feature.link.path)} className="home-feature-img">
              <img src={c.feature.src} alt={c.feature.alt} decoding="async" />
            </a>
            <figcaption>
              {c.feature.caption}{' '}
              <a href={c.feature.link.path} onClick={go(c.feature.link.path)}>{c.feature.link.label}</a>
            </figcaption>
          </figure>

          <div className="home-list">
            <h3>{c.listTitle}</h3>
            <ul>
              {c.list.map(item => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                  {item.link && (
                    <a href={item.link.path} onClick={go(item.link.path)}>See {item.link.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function AimLogo({ className }: { className?: string }) {
  return (
    <svg className={className} width="98" height="136" viewBox="0 0 98 136" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Red → accent, Black → currentColor */}
      <g>
        <g className="logo-a">
          <path d="M48.8356 0L3.10181 62.162H8.4907L48.8356 7.98843L88.7268 62.1094H95.0081L48.8356 0Z" fill="var(--color-accent)"/>
          <path d="M49.0549 29.7334L43.8335 34.9548L49.0549 40.1762L54.2763 34.9548L49.0549 29.7334Z" fill="var(--color-accent)"/>
        </g>
        <path className="logo-bar" d="M93.8304 68.6157H4.27946V73.8518H93.8304V68.6157Z" fill="currentColor"/>
        <path className="logo-m" d="M48.9715 52.2939L97.4382 2.81926L97.573 62.0947L92.7761 62.0976V57.329H92.8064L92.739 14.4999L50.9353 57.1747L48.9715 59.1875L5.2029 13.7616L4.93434 57.329H4.96364V62.1581L0.16774 62.162L0.570084 2.08098L48.9715 52.2939Z" fill="currentColor"/>
      </g>
      <g className="logo-eye">
        <path d="M48.2662 91.0278C37.9953 91.0278 29.6713 99.3518 29.6713 109.623C29.6713 119.894 37.9953 128.285 48.2662 128.285C58.537 128.285 66.8611 119.961 66.8611 109.69C66.8611 99.419 58.537 91.0278 48.2662 91.0278ZM62.0949 109.623C62.0949 117.275 55.919 123.451 48.2662 123.451C40.6134 123.451 34.4375 117.275 34.4375 109.623C34.4375 101.97 40.6134 95.794 48.2662 95.794C55.919 95.794 62.0949 102.037 62.0949 109.623Z" fill="var(--color-accent)"/>
        <path d="M92.2361 107.475C87.1343 104.991 81.5625 100.963 76.9306 96.331C69.0093 88.4097 58.8056 83.9792 48.3333 83.9792H48.1319C37.6597 84.0463 27.5903 88.4097 19.7361 96.331C15.1042 100.963 9.53241 104.991 4.43055 107.475L0 109.623L4.43055 111.771C9.53241 114.255 15.1042 118.282 19.7361 122.914C27.5903 130.769 37.7269 135.199 48.1319 135.266H48.3333C58.8056 135.266 68.9421 130.903 76.9306 122.914C81.5625 118.282 87.1343 114.255 92.2361 111.771L96.6667 109.623L92.2361 107.475ZM86.1944 109.623C81.7639 112.241 77.3333 115.731 73.5741 119.558C58.9398 134.192 37.7269 134.192 23.0926 119.558C19.3333 115.799 14.8356 112.308 10.4722 109.623C14.9028 107.005 19.3333 103.514 23.0926 99.6875C37.7269 85.0532 58.9398 85.0532 73.5741 99.6875C77.2662 103.514 81.7639 107.005 86.1944 109.623Z" fill="currentColor"/>
        <path className="logo-pupil" d="M48.2662 115.597C51.5659 115.597 54.2408 112.922 54.2408 109.623C54.2408 106.323 51.5659 103.648 48.2662 103.648C44.9666 103.648 42.2917 106.323 42.2917 109.623C42.2917 112.922 44.9666 115.597 48.2662 115.597Z" fill="currentColor"/>
      </g>
    </svg>
  )
}
