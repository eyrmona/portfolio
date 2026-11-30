import { useEffect, useRef, useState } from 'react'
import home from '../../../assets/decks/cli/scaffold/home.webp'
import dashboards from '../../../assets/decks/cli/scaffold/dashboards.webp'
import generic from '../../../assets/decks/cli/scaffold/generic.webp'
import genericDark from '../../../assets/decks/cli/scaffold/generic-dark.webp'
import patterns from '../../../assets/decks/cli/scaffold/patterns.webp'
import form from '../../../assets/decks/cli/scaffold/form.webp'
import './live.css'

/* The project create-intapp-app scaffolds, clicked through by a pointer.
   Targets are fractions of the screen, measured in the app at 1720 × 908. */

const SCREENS = { home, dashboards, generic, 'generic-dark': genericDark, patterns, form }
type Screen = keyof typeof SCREENS
type Box = { x: number; y: number; w: number; h: number }
type Step = { wait: number } | { click: Box; to: Screen; fade?: number } | { go: Screen }

const STEPS: Step[] = [
  { wait: 1800 },
  { click: { x: 0.079, y: 0.238, w: 0.203, h: 0.380 }, to: 'dashboards' },
  { wait: 1300 },
  { click: { x: 0.398, y: 0.282, w: 0.203, h: 0.141 }, to: 'generic' },
  { wait: 1600 },
  { click: { x: 0.965, y: 0.011, w: 0.026, h: 0.048 }, to: 'generic-dark', fade: 500 },
  { wait: 2200 },
  { go: 'home' },
  { wait: 1000 },
  { click: { x: 0.292, y: 0.238, w: 0.203, h: 0.380 }, to: 'patterns' },
  { wait: 1300 },
  { click: { x: 0.398, y: 0.282, w: 0.203, h: 0.141 }, to: 'form', fade: 400 },
  { wait: 2800 },
  { go: 'home' },
]

const LABEL = 'Animated scaffolded project: from the Your Projects landing page, Dashboard Designs opens the '
  + 'Generic Dashboard template, which switches to dark mode; then Patterns opens the Basic Form pattern in a modal.'

const pct = (v: number) => `${v * 100}%`

export default function ScreenFlow() {
  const [shown, setShown] = useState<Screen>('home')
  const [fade, setFade] = useState(300)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const hitRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stopped = false
    const cursor = cursorRef.current!
    const hit = hitRef.current!
    const sleep = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (stopped ? rej(new Error('stop')) : res()), ms))
    const show = (s: Screen, ms = 300) => { setFade(ms); setShown(s) }

    async function play(): Promise<void> {
      show('home', 0)
      cursor.classList.remove('is-visible')
      Object.assign(cursor.style, { left: '62%', top: '78%' })
      for (const s of STEPS) {
        if ('wait' in s) await sleep(s.wait)
        else if ('go' in s) { cursor.classList.remove('is-visible'); show(s.go, 450); await sleep(450) }
        else {
          const r = s.click
          Object.assign(cursor.style, { left: pct(r.x + r.w / 2), top: pct(r.y + r.h / 2) })
          cursor.classList.add('is-visible')
          await sleep(950)
          Object.assign(hit.style, { left: pct(r.x), top: pct(r.y), width: pct(r.w), height: pct(r.h) })
          hit.classList.add('is-on')
          await sleep(350)
          cursor.classList.add('is-down')
          await sleep(150)
          cursor.classList.remove('is-down')
          hit.classList.remove('is-on')
          show(s.to, s.fade ?? 300)
          await sleep(s.fade ?? 300)
        }
      }
      return play()
    }
    play().catch(() => {})
    return () => { stopped = true }
  }, [])

  return (
    <div className="sc" role="img" aria-label={LABEL}>
      {(Object.keys(SCREENS) as Screen[]).map(n => (
        <img
          key={n}
          src={SCREENS[n]}
          alt=""
          decoding="async"
          className={n === shown ? 'is-shown' : ''}
          style={{ transitionDuration: `${fade}ms` }}
        />
      ))}
      <span className="sc-hit" ref={hitRef} />
      <span className="sc-cursor" ref={cursorRef} />
    </div>
  )
}
