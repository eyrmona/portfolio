import { useEffect, useRef } from 'react'
import './live.css'

/* The UDS Icon Library search, as in IDS-Icons: a substring match on the
   class name, a clear button while there's a query, a "No results" state,
   and skeleton icons while SVGs load. Data: data/ids-icons.json. */

const QUERIES = ['calendar', 'user', 'chart']
const SHOWN = 12
const VERSION = 'v2.20.0'

interface IconData { names: string[]; svgs: Record<string, string> }

const esc = (s: string) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

export default function IconSearch() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current!
    const $ = <T extends Element>(s: string) => root.querySelector(s) as T
    const search = $<HTMLElement>('.is-search')
    const text = $<HTMLElement>('.is-text')
    const placeholder = $<HTMLElement>('.is-placeholder')
    const clearBtn = $<HTMLElement>('.is-clear')
    const results = $<HTMLElement>('.is-results')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let stopped = false
    let data: IconData
    let showing: string[] = []
    const timers: number[] = []
    const sleep = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (stopped ? rej(new Error('stop')) : res()), ms))

    const render = (query: string, animate: boolean) => {
      const list = data.names.filter(n => n.toLowerCase().includes(query)).slice(0, SHOWN)
      if (!list.length) {
        results.innerHTML = `<div class="is-empty"><p>No results found for "${esc(query)}"</p><p class="is-count">0 icons match your search</p></div>`
        showing = []
        return
      }
      const before = new Set(showing)
      results.innerHTML = `<div class="is-grid">${list.map(n => {
        const fresh = animate && !before.has(n)
        return `<div class="is-card${fresh ? ' is-new' : ''}"><div class="is-icon${fresh ? ' is-loading' : ''}" data-icon="${esc(n)}">${fresh ? '' : data.svgs[n] || ''}</div><code>.${esc(n)}</code></div>`
      }).join('')}</div>`
      showing = list
      if (animate) {
        results.querySelectorAll<HTMLElement>('.is-loading').forEach((icon, i) => timers.push(window.setTimeout(() => {
          icon.classList.remove('is-loading')
          icon.innerHTML = data.svgs[icon.dataset.icon!] || ''
        }, 160 + i * 25)))
      }
    }

    const setQuery = (q: string) => {
      text.textContent = q
      placeholder.hidden = !!q
      clearBtn.hidden = !q
    }

    async function play(): Promise<void> {
      setQuery('')
      search.classList.remove('is-focused')
      render('', false)
      await sleep(1800)
      for (const q of QUERIES) {
        search.classList.add('is-focused')
        await sleep(400)
        for (let i = 1; i <= q.length; i += 1) {
          setQuery(q.slice(0, i))
          render(q.slice(0, i), true)
          await sleep(170 + Math.random() * 90)
        }
        await sleep(2600)
        clearBtn.classList.add('is-pressed')
        await sleep(260)
        clearBtn.classList.remove('is-pressed')
        setQuery('')
        render('', true)
        await sleep(1300)
      }
      search.classList.remove('is-focused')
      await sleep(1500)
      return play()
    }

    import('../data/ids-icons.json').then(m => {
      if (stopped) return
      data = m.default as IconData
      $<HTMLElement>('.is-search-icon').innerHTML = data.svgs['ids-icon-search'] || ''
      root.hidden = false
      render('', false)
      if (!reduce) play().catch(() => {})
    })
    return () => { stopped = true; timers.forEach(clearTimeout) }
  }, [])

  return (
    <div className="is-wrap">
      <div
        className="is"
        ref={rootRef}
        hidden
        role="img"
        aria-label={`Animated UDS Icon Library: searching ${QUERIES.map(q => `“${q}”`).join(', ')} filters the icon list as you type.`}
      >
        <div className="is-header" aria-hidden="true"><h3>UDS Icon Library</h3><span className="is-version">{VERSION}</span></div>
        <div className="is-search" aria-hidden="true">
          <span className="is-search-icon" />
          <span className="is-input">
            <span className="is-placeholder">Search for an icon...</span>
            <span className="is-text" />
            <span className="is-caret" />
          </span>
          <span className="is-clear" hidden>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>
          </span>
        </div>
        <div className="is-results" aria-hidden="true" />
      </div>
    </div>
  )
}
