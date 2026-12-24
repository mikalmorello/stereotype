import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DONATE_URL } from '../lib/site.js'
import { wasSignedIn } from '../lib/signedIn.js'

// The third value marks pages whose heading is the word itself.
const links = [
  ['/', 'Everyone'],
  ['/favorites', 'Saved'],
  ['/about', 'About', true],
  ['/rights', 'Usage rights and privacy', true],
  ['/contact', 'Contact', true],
]

// A native dialog: the browser keeps focus inside, closes it on Escape and returns focus after.
export default function Menu() {
  const ref = useRef(null)
  const location = useLocation()
  // The word that travels up to become the heading of the page it opens. Only ever one.
  const [picked, setPicked] = useState(null)
  const close = () => {
    setPicked(null)
    ref.current?.close()
  }

  // Close on arrival, not on the click, so the page is there before focus moves.
  useLayoutEffect(close, [location.key])

  return (
    <>
      <button className="pill iconed bars" aria-label="Menu" aria-haspopup="dialog" onClick={() => ref.current.showModal()}>
        <svg viewBox="0 0 16 16" width="30" height="30" aria-hidden="true"><path d="M2 4h12" /><path d="M2 8h12" /><path d="M2 12h12" /></svg>
      </button>
      {/* A click on the dialog itself is a click on the empty space around the links. */}
      <dialog ref={ref} className="menu" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
        <button className="pill iconed cross" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 16 16" width="30" height="30" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
        </button>
        <nav aria-label="Site">
          <ul role="list">
            {[...links, ['/account', wasSignedIn() ? 'Account' : 'Sign in', true]].map(([to, label, isHeading]) => {
              const current = location.pathname + location.hash === to
              return (
                <li key={to}>
                  <Link
                    to={to}
                    viewTransition
                    aria-current={current ? 'page' : undefined}
                    onClick={() => (current ? close() : isHeading && setPicked(to))}
                  >
                    {/* The word alone travels, without the link's padding. */}
                    <span style={{ viewTransitionName: picked === to ? 'heading' : undefined }}>{label}</span>
                  </Link>
                </li>
              )
            })}
            {DONATE_URL && <li><a href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a></li>}
          </ul>
        </nav>
      </dialog>
    </>
  )
}
