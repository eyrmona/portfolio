import { useEffect, useRef } from 'react'
import './live.css'

/* The UDS Token Visualizer on the Button tokens. A token is clicked to show
   what references it, then dark mode swaps every value and alias.
   Data comes from the app's own tokenUtils (data/ids-tokens.json). */

interface Token { name: string; ref?: string; value: string; count: number }
interface ModeData {
  stats: { total: number; groups: number }
  section: { title: string; tag: string }
  group: { label: string; tokens: Token[] }
  detail: { selected: Token; usage: Token[] }
  theme: Record<string, string>
  link: string
}
type Data = Record<'light' | 'dark', ModeData>

const esc = (s: string) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

const card = (t: Token, attrs = '') => `
  <div class="tk-card" ${attrs}>
    <div class="tk-swatch" style="background:${esc(t.value)}"></div>
    <div class="tk-info">
      <div class="tk-name">${esc(t.name)}</div>
      ${t.ref ? `<div class="tk-ref">${esc(t.ref)}</div>` : ''}
      <div class="tk-value">${esc(t.value)}</div>
      <div class="tk-badges">${t.count > 0 ? `<span class="tk-count">${t.count}</span>` : '<span class="tk-unref">Not referenced</span>'}</div>
    </div>
  </div>`

export default function TokenVisualizer() {
  const appRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const app = appRef.current!
    const main = mainRef.current!
    const cursor = cursorRef.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let stopped = false
    let data: Data
    let mode: 'light' | 'dark' = 'light'
    const sleep = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (stopped ? rej(new Error('stop')) : res()), ms))

    const setMode = (m: 'light' | 'dark') => {
      mode = m
      app.dataset.mode = m
      const th = data[m].theme
      const vars: Record<string, string> = {
        '--tk-surface': th['surface.primary'], '--tk-bg': th['surface.secondary'], '--tk-text': th['text.primary.enabled'],
        '--tk-text-2': th['text.secondary.enabled'], '--tk-border': th['border.light'], '--tk-link': data[m].link,
      }
      Object.entries(vars).forEach(([k, v]) => app.style.setProperty(k, v))
    }

    const overview = (changed: boolean) => {
      const d = data[mode]
      main.innerHTML = `
        <div class="tk-section"><h4>${esc(d.section.title)}</h4><span class="tk-tag">${esc(d.section.tag)}</span></div>
        <div class="tk-stats">
          <div class="tk-stat"><b>${d.stats.total}</b><span>Total tokens</span></div>
          <div class="tk-stat"><b>${d.stats.groups}</b><span>Groups</span></div>
        </div>
        <div class="tk-group-label"><span>${esc(d.group.label)}</span><span class="tk-count">${d.group.tokens.length}</span></div>
        <div class="tk-grid">${d.group.tokens.map(t => card(t, `${t.name === d.detail.selected.name ? 'data-target' : ''}${changed ? ' data-changed' : ''}`)).join('')}</div>`
    }

    const detail = () => {
      const d = data[mode].detail
      main.innerHTML = `
        <div class="tk-back" data-back>← Back</div>
        <div class="tk-label">Selected token</div>
        <div class="tk-featured">${card(d.selected)}</div>
        <div class="tk-label">Referenced by ${d.usage.length} token${d.usage.length !== 1 ? 's' : ''}</div>
        <div class="tk-grid tk-grid--in">${d.usage.map((t, i) => card(t, `style="animation-delay:${i * 35}ms"`)).join('')}</div>`
    }

    // A pointer moves to an element inside the app and clicks it
    const clickOn = async (target: Element | null) => {
      if (!target) return
      const a = app.getBoundingClientRect()
      const r = target.getBoundingClientRect()
      const scale = a.width / app.offsetWidth
      cursor.style.left = `${(r.left - a.left + Math.min(r.width * 0.5, 120 * scale)) / scale}px`
      cursor.style.top = `${(r.top - a.top + r.height * 0.45) / scale}px`
      cursor.classList.add('is-visible')
      await sleep(900)
      target.classList.add('is-hover')
      await sleep(350)
      cursor.classList.add('is-down')
      await sleep(160)
      cursor.classList.remove('is-down')
      await sleep(120)
    }

    async function play(): Promise<void> {
      setMode('light')
      overview(false)
      cursor.classList.remove('is-visible')
      cursor.style.left = '70%'
      cursor.style.top = '80%'
      await sleep(1600)
      await clickOn(main.querySelector('[data-target]'))
      detail()
      await sleep(3600)
      await clickOn(main.querySelector('[data-back]'))
      overview(false)
      await sleep(900)
      cursor.classList.remove('is-visible')
      await sleep(500)
      setMode('dark')
      overview(true)
      await sleep(3800)
      await clickOn(main.querySelector('[data-target]'))
      detail()
      await sleep(3200)
      cursor.classList.remove('is-visible')
      setMode('light')
      overview(true)
      await sleep(1200)
      return play()
    }

    import('../data/ids-tokens.json').then(m => {
      if (stopped) return
      data = m.default as unknown as Data
      setMode('light')
      overview(false)
      app.hidden = false
      if (!reduce) play().catch(() => {})
    })
    return () => { stopped = true }
  }, [])

  return (
    <div className="tk-wrap">
      <div
        className="tk"
        ref={appRef}
        hidden
        role="img"
        aria-label="Animated UDS Token Visualizer: the Button tokens; clicking color.button.primary.text.default shows the 12 tokens that reference it, then dark mode swaps every value and alias."
      >
        <div className="tk-header" aria-hidden="true"><h3>UDS Tokens</h3><span className="tk-mode" /></div>
        <div className="tk-main" ref={mainRef} aria-hidden="true" />
        <div className="tk-cursor" ref={cursorRef} aria-hidden="true" />
      </div>
    </div>
  )
}
