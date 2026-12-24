import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { stillness } from '../lib/motion.js'

// The saved count last shown, to notice when it has changed.
let counted

// The heart: the way to the saved view, filled once anyone is saved, popping when that changes.
// On the saved view it shows as pressed in, and leads back to everyone.
export default function SavedLink({ n, on = false }) {
  const ref = useRef(null)
  useEffect(() => {
    if (counted !== undefined && counted !== n && !stillness()) {
      ref.current.animate({ scale: [1, 1.45, 1] }, { duration: 600, delay: 200, easing: 'ease-out' })
    }
    counted = n
  }, [n])
  return (
    <Link className={['pill round', n && 'kept', on && 'on'].filter(Boolean).join(' ')} to={on ? '/' : '/favorites'} viewTransition aria-label={on ? 'Show everyone' : `Saved people (${n})`}>
      <svg ref={ref} viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
        <path d="M12 21C5 16 2 12.5 2 8.6 2 5.5 4.400 3 7.4 3c1.900 0 3.600 1 4.600 2.600C13 4 14.700 3 16.600 3 19.600 3 22 5.500 22 8.600 22 12.500 19 16 12 21Z" />
      </svg>
    </Link>
  )
}
