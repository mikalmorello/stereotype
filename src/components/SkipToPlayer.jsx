// Hidden until reached with the keyboard. The player sits last in the page, so without
// this it is only reachable by tabbing past every face.
export default function SkipToPlayer({ slug, children }) {
  return (
    <button className="skip" onClick={() => document.querySelector(`[data-player="${slug}"]`)?.focus()}>
      {children}
    </button>
  )
}
