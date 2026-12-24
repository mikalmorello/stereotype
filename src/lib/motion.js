// The one place that decides whether anything moves: the visitor's reduced motion setting,
// set on their device or browser. The stylesheet reads it from <html data-motion="on|off">.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

// For motion started from code; the stylesheet turns its own off.
export const stillness = () => reduced.matches

const apply = () => { document.documentElement.dataset.motion = stillness() ? 'off' : 'on' }

reduced.addEventListener('change', apply)
apply()
