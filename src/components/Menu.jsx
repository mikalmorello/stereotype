import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DONATE_URL } from '../lib/site.js'

const links = [
  ['/', 'Everyone'],
  ['/favorites', 'Saved'],
  ['/about', 'About'],
  ['/rights', 'Usage rights and privacy'],
  ['/about#contact', 'Contact'],
]

// A native dialog: the browser keeps focus inside, closes it on Escape and returns focus after.
export default function Menu() {
  const ref = useRef(null)
  const location = useLocation()
  const close = () => ref.current?.close()

  // Close on arrival, not on the click, so the page is there before focus moves.
  useEffect(close, [location.key])

  return (
    <>
      <button className="pill" aria-haspopup="dialog" onClick={() => ref.current.showModal()}>Menu</button>
      {/* A click on the dialog itself is a click on the empty space around the links. */}
      <dialog ref={ref} className="menu" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
        <button className="pill" onClick={close}>Close</button>
        <nav aria-label="Site">
          <ul role="list">
            {links.map(([to, label]) => (
              <li key={to}><Link to={to} aria-current={location.pathname + location.hash === to ? 'page' : undefined} onClick={close}>{label}</Link></li>
            ))}
            {DONATE_URL && <li><a href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a></li>}
          </ul>
        </nav>
      </dialog>
    </>
  )
}
