import type { ReactNode } from 'react'

/** Terminal colour helpers */
export const T = {
  cmd: (s: ReactNode) => <><span className="t-dim">$</span> {s}</>,
  ok: (s: ReactNode) => <><span className="t-ok">✔</span> {s}</>,
  err: (s: ReactNode) => <><span className="t-err">✖</span> {s}</>,
  dim: (s: ReactNode) => <span className="t-dim">{s}</span>,
  acc: (s: ReactNode) => <span className="t-accent">{s}</span>,
  add: (s: ReactNode) => <span className="t-ok">{s}</span>,
  del: (s: ReactNode) => <span className="t-err">{s}</span>,
  b: (s: ReactNode) => <span className="t-b">{s}</span>,
}
