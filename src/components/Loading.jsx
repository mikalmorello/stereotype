// Shown while the database answers: a quiet wall of color where the faces will be.
import { BETA } from '../lib/site.js'
import { backdrops, backdropStyle } from '../lib/backdrops.js'

const names = Object.keys(backdrops)

export default function Loading() {
  if (/\/account\/?$/.test(window.location.pathname)) {
    return (
      <main className="loading" aria-busy="true">
        <header className="band masthead">
          <div className="brand"><h1>Stereotype</h1>{BETA && <span className="beta">Beta</span>}</div>
          <span className="sr-only">Loading</span>
        </header>
      </main>
    )
  }
  return (
    <main className="loading" aria-busy="true">
      <header className="band masthead">
        <div className="brand"><h1>Stereotype</h1>{BETA && <span className="beta">Beta</span>}</div>
        <p>A new way to discover music</p>
        <span className="sr-only">Loading</span>
      </header>
      <ul className="grid" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <li key={i} style={{ ...backdropStyle(names[(i * 3) % names.length]), '--wait': `${(i % 6) * -0.2}s` }} />
        ))}
      </ul>
    </main>
  )
}
