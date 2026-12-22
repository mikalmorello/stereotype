import { Link, useParams } from 'react-router-dom'

export default function Profile() {
  const { slug } = useParams()
  return (
    <main>
      <h1>Profile: {slug}</h1>
      <p>Placeholder until profiles are built.</p>
      <Link to="/">Back to the wall</Link>
    </main>
  )
}
