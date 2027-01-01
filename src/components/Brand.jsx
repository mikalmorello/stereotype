import { Link } from 'react-router-dom'
import { BETA } from '../lib/site.js'

// The name, with a Beta tag until launch. Always a link home; also the page heading on the wall.
export default function Brand({ heading = false }) {
  const home = <Link to="/" viewTransition>Stereotype</Link>
  return (
    <div className="brand">
      {heading ? <h1>{home}</h1> : home}
      {BETA && <span className="beta">Beta</span>}
    </div>
  )
}
