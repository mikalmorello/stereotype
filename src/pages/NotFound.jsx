import { Link } from 'react-router-dom'
import Drawing from '../components/Drawing.jsx'
import { useTitle } from '../lib/title.js'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <main tabIndex={-1} className="band empty">
      <Drawing name="missing" />
      <h1>Page not found</h1>
      <Link className="pill" to="/">Back to the wall</Link>
    </main>
  )
}
