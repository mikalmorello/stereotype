// A soft rise of hearts from behind the person, once, when they are saved.
const HEART = 'M12 21C5 16 2 12.5 2 8.6 2 5.5 4.400 3 7.4 3c1.900 0 3.600 1 4.600 2.600C13 4 14.700 3 16.600 3 19.600 3 22 5.500 22 8.600 22 12.500 19 16 12 21Z'
const COUNT = 16

export default function Hearts() {
  return (
    <div className="hearts" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => {
        // Stepping by 7 spreads neighbors in time across the width.
        const across = ((i * 7) % COUNT) / COUNT
        const size = 16 + ((i * 5) % 4) * 7
        return (
          <span key={i} style={{ animationDelay: `${i * 0.07}s`, animationDuration: `${1.8 + (i % 3) * 0.3}s`, '--sway': `${i % 2 ? 18 : -18}px` }}>
            <svg width={size} height={size} viewBox="0 0 24 24" style={{ left: `${4 + across * 88}%` }}>
              <path d={HEART} />
            </svg>
          </span>
        )
      })}
    </div>
  )
}
