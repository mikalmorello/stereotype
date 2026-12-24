import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toggleMotion, useStillness } from '../lib/motion.js'
import { DONATE_URL } from '../lib/site.js'
import { dismissDonate, timeToAsk } from '../lib/visits.js'

export default function Footer() {
  const still = useStillness()
  const [, setDismissed] = useState(false)

  return (
    <footer className="band">
      {DONATE_URL && timeToAsk() && (
        <p className="donate">
          Enjoying the site? Think about donating to help cover basic hosting costs.
          <a className="pill" href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a>
          <button onClick={() => { dismissDonate(); setDismissed(true) }}>No thanks</button>
        </p>
      )}
      <Link to="/about" viewTransition>About</Link>
      <Link to="/rights" viewTransition>Usage rights and privacy</Link>
      <button onClick={toggleMotion}>{still ? 'Turn on animations' : 'Turn off animations'}</button>
    </footer>
  )
}
