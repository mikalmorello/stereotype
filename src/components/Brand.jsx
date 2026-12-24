import { Link } from 'react-router-dom'
import { BETA } from '../lib/site.js'

// The name, with a Beta tag until launch. A heading on the wall, a way home elsewhere.
export default function Brand({ heading = false }) {
  return (
    <div className="brand">
      {heading ? <h1>Stereotype</h1> : <Link to="/" viewTransition>Stereotype</Link>}
      {BETA && <span className="beta">Beta</span>}
    </div>
  )
}
