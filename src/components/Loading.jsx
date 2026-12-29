// Shown while the database answers, in the shape of the page that is coming: a quiet wall of
// color for the wall, one large panel and its column for a person, the header for a text page.
import builtIn from '../data/profiles.json'
import { BETA } from '../lib/site.js'
import { backdrops, backdropStyle } from '../lib/backdrops.js'

const names = Object.keys(backdrops)

export default function Loading() {
  const slug = window.location.pathname.match(/\/p\/([^/]+)\/?$/)?.[1]
  if (slug) {
    const person = builtIn.find((p) => p.slug === slug)
    const backdrop = person?.backdrop ?? names[0]
    return (
      <main className="loading profile" aria-busy="true" style={backdropStyle(backdrop)}>
        <span className="sr-only">Loading</span>
        <div className={person?.cutout ? 'portrait tall' : 'portrait'} aria-hidden="true" />
        <div className="info band" aria-hidden="true">
          <nav><i /><i /><i /></nav>
          <i className="title" />
          <i className="title short" />
          <i className="list" />
        </div>
      </main>
    )
  }
  if (/\/(account|about|contact|rights)\/?$/.test(window.location.pathname)) {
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
