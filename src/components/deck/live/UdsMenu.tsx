import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import './live.css'

/* The live UDS Menu. The component itself is the slide-decks custom element
   (public/uds-menu), loaded once on first use. React only hands it markup and
   listens to its events. */

let loading: Promise<void> | null = null

function loadUdsMenu() {
  if (loading) return loading
  const base = `${import.meta.env.BASE_URL}uds-menu/`
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = `${base}menu.css`
  document.head.append(css)
  loading = new Promise((resolve, reject) => {
    const js = document.createElement('script')
    js.src = `${base}menu.js`
    js.onload = () => resolve()
    js.onerror = () => { loading = null; reject(new Error('UDS menu failed to load')) }
    document.head.append(js)
  })
  return loading
}

const escapeHtml = (s: string) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

interface SelectDetail { label: string; value: string; type?: string }
interface ToggleDetail { label: string; value: string; checked: boolean }

/** Markup for <uds-menu> elements, rendered as-is */
function MenuHost({ html, className = 'uds-host' }: { html: string; className?: string }) {
  const [ready, setReady] = useState(() => !!customElements.get('uds-menu'))
  useEffect(() => {
    if (ready) return
    loadUdsMenu().then(() => setReady(true)).catch(() => {})
  }, [ready])
  // The markup is set once per string; the custom element owns it from then on
  const inner = useMemo(() => ({ __html: html }), [html])
  return <div className={className} data-ready={ready || undefined} dangerouslySetInnerHTML={inner} />
}

type Feedback = 'status' | 'events' | 'keys'

const KEY_NAMES: Record<string, string> = {
  ArrowDown: '↓', ArrowUp: '↑', ArrowLeft: '←', ArrowRight: '→', Enter: 'Enter', ' ': 'Space',
  Escape: 'Esc', Tab: 'Tab', Home: 'Home', End: 'End',
}

/**
 * A live menu with a readout under it: the last choice, the event an engineer
 * would receive, or where keyboard focus went.
 */
export function MenuDemo({ html, feedback = 'status', hint, initial = '' }: {
  html: string
  feedback?: Feedback
  hint?: ReactNode
  initial?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [readout, setReadout] = useState(initial)

  useEffect(() => {
    const root = ref.current!
    const onSelect = (e: Event) => {
      const d = (e as CustomEvent<SelectDetail>).detail
      if (feedback === 'events') {
        setReadout(`udsClick {\n  value: '${d.value}',\n  label: '${d.label}',\n  isDestructive: ${d.type === 'destructive'},\n  isToggle: false\n}`)
      } else if (feedback === 'status') {
        setReadout(`${d.type === 'destructive' ? 'Would ask to confirm' : 'Chose'} “${d.label}”`)
      }
    }
    const onToggle = (e: Event) => {
      const d = (e as CustomEvent<ToggleDetail>).detail
      if (feedback === 'events') setReadout(`udsToggleChange {\n  menuItemValue: '${d.value}',\n  checked: ${d.checked}\n}`)
      else if (feedback === 'status') setReadout(`“${d.label}” turned ${d.checked ? 'on' : 'off'} · menu stays open`)
    }
    const onKey = (e: KeyboardEvent) => {
      if (feedback !== 'keys' || !KEY_NAMES[e.key]) return
      setTimeout(() => {
        const a = document.activeElement as HTMLElement | null
        let where = 'outside the menu'
        if (a && root.contains(a)) {
          if (a.matches('.uds-menu-item')) where = `“${a.querySelector('.uds-menu-item__label')?.textContent}” ${a.getAttribute('role')}`
          else if (a.matches('.uds-overflow__trigger')) where = `trigger (${a.getAttribute('aria-expanded') === 'true' ? 'expanded' : 'collapsed'})`
          else if (a.matches('.uds-menu__search-input')) where = 'search field'
          else if (a.matches('.uds-menu__back')) where = 'back button'
          else where = a.textContent?.trim() || a.localName
        }
        setReadout(`Pressed ${KEY_NAMES[e.key]} · focus is on ${where}`)
      })
    }
    root.addEventListener('uds-select', onSelect)
    root.addEventListener('uds-toggle-change', onToggle)
    document.addEventListener('keydown', onKey, true)
    return () => {
      root.removeEventListener('uds-select', onSelect)
      root.removeEventListener('uds-toggle-change', onToggle)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [feedback])

  return (
    <div className="ud" ref={ref}>
      <MenuHost html={html} />
      {feedback === 'events' ? (
        <pre className="ud-code" aria-live="polite">{readout || '// Click a row or toggle to see its event'}</pre>
      ) : (
        <p className="ud-readout" aria-live="polite">{readout || ' '}</p>
      )}
      {hint && <p className="ud-hint">{hint}</p>}
    </div>
  )
}

/* ── Playgrounds: controls drive a preview menu ── */

const USERS: [string, string][] = [
  ['Maya Chen', 'maya.chen@northwind.example'],
  ['Joe Smith', 'joe.smith@northwind.example'],
  ['Priya Raman', 'priya.raman@northwind.example'],
  ['Daniel Patel', 'dan.patel@northwind.example'],
  ['Sofia Lopez', 'sofia.lopez@northwind.example'],
  ['Ken Ito', 'ken.ito@northwind.example'],
]
const userItems = (selected: string) => USERS.map(([n, m]) =>
  `<uds-menu-item description="${escapeHtml(m)}"${n === selected ? ' selected' : ''}>${escapeHtml(n)}</uds-menu-item>`).join('')

type Flags = Record<'header' | 'eyebrow' | 'nesting' | 'search' | 'toggle' | 'footer', boolean>

function previewMarkup(f: Flags) {
  const attrs = [f.header ? 'header="User profile"' : '', f.search && !f.nesting ? 'searchable' : '', 'label="Preview"'].join(' ')
  const meta = (eyebrow: string) => (f.eyebrow ? ` eyebrow="${eyebrow}"` : '')
  const items = [
    `<uds-menu-item${meta('Viewing as')} ${f.nesting ? 'opens="pv-users" reflect="label"' : ''}>Maya Chen</uds-menu-item>`,
    `<uds-menu-item${meta('Language')} ${f.nesting ? 'opens="pv-lang" reflect="label"' : ''}>English (US)</uds-menu-item>`,
    f.toggle ? '<uds-menu-divider></uds-menu-divider><uds-menu-item toggle checked>Email reminders</uds-menu-item>' : '<uds-menu-item>Preferences</uds-menu-item>',
  ]
  const panels = f.nesting ? `
    <uds-menu-panel id="pv-users" title="Back" label="View as" selectable ${f.search ? 'searchable' : ''} scroll-after="4">${userItems('Maya Chen')}</uds-menu-panel>
    <uds-menu-panel id="pv-lang" title="Back" label="Language" selectable>
      <uds-menu-item selected>English (US)</uds-menu-item><uds-menu-item>Français</uds-menu-item><uds-menu-item>Deutsch</uds-menu-item>
    </uds-menu-panel>` : ''
  const footer = f.footer ? '<div slot="footer"><button type="button" class="uds-menu-footer-btn">Sign out</button></div>' : ''
  return `<uds-menu ${attrs}>${items.join('')}${panels}${footer}</uds-menu>`
}

const PROPS: { key: keyof Flags; label: string }[] = [
  { key: 'header', label: 'Header' },
  { key: 'eyebrow', label: 'Eyebrows' },
  { key: 'nesting', label: 'Nesting' },
  { key: 'search', label: 'Search' },
  { key: 'toggle', label: 'Toggle row' },
  { key: 'footer', label: 'Footer' },
]

/** Switch properties on and off; the menu rebuilds live */
export function PropertiesPlayground() {
  const [flags, setFlags] = useState<Flags>({ header: true, eyebrow: true, nesting: true, search: true, toggle: true, footer: false })
  return (
    <div className="ud-play">
      <fieldset className="ud-controls">
        <legend>Properties</legend>
        {PROPS.map(p => (
          <button
            key={p.key}
            type="button"
            role="switch"
            aria-checked={flags[p.key]}
            className="ud-switch"
            onClick={() => setFlags(f => ({ ...f, [p.key]: !f[p.key] }))}
          >
            <span className="ud-switch-track" aria-hidden="true" />
            {p.label}
          </button>
        ))}
      </fieldset>
      <MenuHost key={JSON.stringify(flags)} html={previewMarkup(flags)} className="uds-host ud-preview" />
    </div>
  )
}

const CONFIGS: Record<string, string> = {
  basic: `<uds-menu label="Row actions">
      <uds-menu-item>Edit</uds-menu-item><uds-menu-item>Duplicate</uds-menu-item>
      <uds-menu-item>Share</uds-menu-item><uds-menu-item type="destructive">Delete</uds-menu-item></uds-menu>`,
  settings: `<uds-menu header="Display" label="Display settings">
      <uds-menu-item toggle checked description="Fits more rows on screen">Compact rows</uds-menu-item>
      <uds-menu-item toggle description="Saturday and Sunday columns">Show weekends</uds-menu-item>
      <uds-menu-item toggle checked>Email reminders</uds-menu-item></uds-menu>`,
  profile: previewMarkup({ header: true, search: true, eyebrow: true, toggle: true, nesting: true, footer: true }),
}

const CONTROL = `<uds-menu selectable header="Configuration" label="Configuration">
  <uds-menu-item selected value="basic">Row actions</uds-menu-item>
  <uds-menu-item value="settings">Settings</uds-menu-item>
  <uds-menu-item value="profile">User profile</uds-menu-item>
</uds-menu>`

/** One menu picks the configuration the other one shows */
export function ConfigsPlayground() {
  const ref = useRef<HTMLDivElement>(null)
  const [config, setConfig] = useState('basic')
  useEffect(() => {
    const el = ref.current!
    const onSelect = (e: Event) => {
      const v = (e as CustomEvent<SelectDetail>).detail.value
      if (CONFIGS[v]) setConfig(v)
    }
    el.addEventListener('uds-select', onSelect)
    return () => el.removeEventListener('uds-select', onSelect)
  }, [])
  return (
    <div className="ud-play ud-play--configs">
      <div ref={ref}><MenuHost html={CONTROL} /></div>
      <MenuHost key={config} html={CONFIGS[config]} className="uds-host ud-preview" />
    </div>
  )
}
