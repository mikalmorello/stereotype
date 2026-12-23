import { Link } from 'react-router-dom'
import Drawing from '../components/Drawing.jsx'

export default function NotFound() {
  return (
    <main className="band empty">
      <Drawing name="missing" />
      <h1>Page not found</h1>
      <Link className="pill" to="/">Back to the wall</Link>
    </main>
  )
}
