import { useEffect, useRef } from 'react'
import './live.css'

/* A terminal that plays create-intapp-app's guided interview, then loops.
   Ported from the slide-decks enhancer; the script mirrors the real CLI. */

type Step =
  | { out: string; wait?: number }
  | { cmd: string; prompt: string }
  | { select: string; options: [string, string?][]; path: number[] }
  | { input: string; value: string; answer?: string }
  | { spin: string; done: string; ms?: number }
  | { end: true; prompt: string }

const PROMPT = 'aimee@studio ~ % '

const STEPS: Step[] = [
  { out: 'Last login: Tue Aug 25 17:02:22 on ttys000' },
  { cmd: 'create-intapp-app', prompt: PROMPT },
  { out: '' },
  { out: '  <span class="t-accent t-b">create-intapp-app</span>' },
  { out: '  <span class="t-dim">Scaffold a new Intapp frontend project</span>' },
  { out: '<span class="t-rule"></span>' },
  { out: '  <span class="t-b">Let\'s set up your project</span>' },
  { out: '<span class="t-rule"></span>', wait: 500 },
  { select: 'Will anyone else be working in this repo with you?', options: [
    ['Individual', 'This project will be managed by me with no other contributors to the code base'],
    ['Team', 'Teammates will contribute, so you\'ll get branching and review guidance'],
  ], path: [1, 0] },
  { input: 'What do you want to call this project?', value: 'timesheet-redesign' },
  { out: '<span class="t-dim">→ Project will be created as: aimee-timesheet-redesign</span>' },
  { spin: 'Checking Azure DevOps for an existing repo…', done: 'Name is available' },
  { select: 'What are you building?', options: [
    ['Prototype', 'Experiment, concept, design artifact, or one-off — deploys to Playground'],
    ['App', 'A feature headed to engineering, built on a product framework'],
  ], path: [1] },
  { select: 'Is this standalone or related to an existing product?', options: [
    ['Standalone', 'No specific product — general or new project'], ['Billstream'], ['Time'], ['Compliance'],
    ['DealCloud'], ['Termsheet'], ['Celeste'], ['Other Product'],
  ], path: [2] },
  { select: 'Framework', options: [['React 18 (Vite)', 'Recommended for Time'], ['Next.js (App Router)'], ['Vanilla JS']], path: [] },
  { select: 'Layout template', options: [['Dashboard'], ['Blank canvas']], path: [] },
  { input: 'Add Vitest for unit tests? <span class="t-dim">(y/N)</span>', value: 'y', answer: 'Yes' },
  { select: 'Which Azure DevOps project?', options: [['Time'], ['Platform'], ['Design Prototypes']], path: [] },
  { out: '' },
  { spin: 'Copying the React 18 template…', done: 'Template copied' },
  { spin: 'Installing @uds/* design system packages…', done: 'Design system installed', ms: 1400 },
  { out: '<span class="t-ok">✔</span> CLAUDE.md written', wait: 220 },
  { out: '<span class="t-ok">✔</span> .github/copilot-instructions.md written', wait: 220 },
  { out: '<span class="t-ok">✔</span> .cursor/rules/ids.mdc written', wait: 220 },
  { out: '<span class="t-ok">✔</span> PreToolUse UDS guard hook wired', wait: 220 },
  { spin: 'Registering the Azure DevOps repo and pipeline…', done: 'Repo and pipeline registered' },
  { out: '' },
  { out: '<span class="t-ok t-b">Done!</span> Next steps:' },
  { out: '  <span class="t-accent">cd aimee-timesheet-redesign</span>' },
  { out: '  <span class="t-accent">npm run dev</span>' },
  { out: '' },
  { end: true, prompt: PROMPT },
]

const LABEL = 'Animated terminal: create-intapp-app asks whether you work solo or with a team, the project name, '
  + 'what you are building, the product and framework, a layout, Vitest and the Azure DevOps project, '
  + 'then scaffolds the project with the design system and AI context files.'

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

export default function LiveTerminal() {
  const linesRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const linesEl = linesRef.current!
    const body = bodyRef.current!
    const fast = matchMedia('(prefers-reduced-motion: reduce)').matches
    let stopped = false
    const ro = new ResizeObserver(() => { body.scrollTop = body.scrollHeight })
    ro.observe(linesEl)

    const sleep = (ms: number) => new Promise<void>((res, rej) =>
      setTimeout(() => (stopped ? rej(new Error('stop')) : res()), fast ? 0 : ms))
    const add = (html = '') => {
      const d = document.createElement('div')
      d.innerHTML = html || '&nbsp;'
      linesEl.append(d)
      while (linesEl.children.length > 80) linesEl.firstChild?.remove()
      return d
    }
    const CURSOR = '<span class="t-cursor"></span>'

    async function play() {
      linesEl.textContent = ''
      for (const s of STEPS) {
        if ('out' in s) { add(s.out); await sleep(s.wait ?? 90) }
        else if ('cmd' in s) {
          const line = add(esc(s.prompt) + CURSOR)
          await sleep(700)
          for (let i = 1; i <= s.cmd.length; i += 1) {
            line.innerHTML = esc(s.prompt) + esc(s.cmd.slice(0, i)) + CURSOR
            await sleep(55 + Math.random() * 60)
          }
          await sleep(450)
          line.innerHTML = esc(s.prompt) + esc(s.cmd)
          await sleep(500)
        } else if ('select' in s) {
          const block = add()
          let at = 0
          const draw = () => {
            const desc = s.options[at][1]
            block.innerHTML = [
              `<span class="t-accent">?</span> <span class="t-b">${s.select}</span>`,
              ...s.options.map(([o], i) => (i === at ? `<span class="t-accent">❯ ${esc(o)}</span>` : `  ${esc(o)}`)),
              desc ? `<span class="t-accent">${esc(desc)}</span>` : null,
              '<span class="t-dim"><b>↑↓</b> navigate • <b>⏎</b> select</span>',
            ].filter(x => x !== null).join('\n')
          }
          draw()
          await sleep(1100)
          for (const target of s.path) {
            while (at !== target) { at += target > at ? 1 : -1; draw(); await sleep(380) }
            await sleep(650)
          }
          await sleep(350)
          block.innerHTML = `<span class="t-ok">✔</span> <span class="t-b">${s.select}</span> <span class="t-accent">${esc(s.options[at][0])}</span>`
          await sleep(300)
        } else if ('input' in s) {
          const line = add()
          const head = `<span class="t-accent">?</span> <span class="t-b">${s.input}</span> `
          line.innerHTML = head + CURSOR
          await sleep(600)
          for (let i = 1; i <= s.value.length; i += 1) {
            line.innerHTML = head + esc(s.value.slice(0, i)) + CURSOR
            await sleep(45 + Math.random() * 55)
          }
          await sleep(500)
          const asked = s.input.replace(/\s*<span class="t-dim">.*?<\/span>/, '')
          line.innerHTML = `<span class="t-ok">✔</span> <span class="t-b">${asked}</span> <span class="t-accent">${esc(s.answer || s.value)}</span>`
          await sleep(300)
        } else if ('spin' in s) {
          const line = add()
          const frames = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'
          const end = s.ms ?? 1000
          for (let n = 0; n * 80 < end && !fast; n += 1) {
            line.innerHTML = `<span class="t-accent">${frames[n % frames.length]}</span> ${esc(s.spin)}`
            await sleep(80)
          }
          line.innerHTML = `<span class="t-ok">✔</span> ${esc(s.done)}`
          await sleep(200)
        } else if ('end' in s) {
          add(esc(s.prompt) + CURSOR)
        }
      }
      if (fast) return
      await sleep(5000)
      return play()
    }

    play().catch(() => {})
    return () => { stopped = true; ro.disconnect() }
  }, [])

  return (
    <div className="term term--live" role="img" aria-label={LABEL}>
      <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>create-intapp-app — 120×30</span></div>
      <div className="term-body" ref={bodyRef} aria-hidden="true"><div ref={linesRef} /></div>
    </div>
  )
}
