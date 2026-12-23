// Small line drawings for pages with nobody on them.
const drawings = {
  // A wall of empty frames with a heart waiting in one.
  keepers: (
    <>
      <rect x="6" y="14" width="44" height="54" rx="8" />
      <rect x="58" y="6" width="44" height="54" rx="8" />
      <rect x="110" y="14" width="44" height="54" rx="8" />
      <path d="M80 46c-8-5-12-9-12-14a6.500 6.500 0 0 1 12-3.500 6.500 6.500 0 0 1 12 3.500c0 5-4 9-12 14Z" />
    </>
  ),
  // A frame with someone who has stepped out of it.
  missing: (
    <>
      <rect x="52" y="4" width="56" height="68" rx="10" />
      <circle cx="80" cy="34" r="13" strokeDasharray="4 6" />
      <path d="M62 72c1-13 8-19 18-19s17 6 18 19" strokeDasharray="4 6" />
    </>
  ),
}

export default function Drawing({ name }) {
  return (
    <svg className="drawing" viewBox="0 0 160 76" aria-hidden="true">
      {drawings[name]}
    </svg>
  )
}
