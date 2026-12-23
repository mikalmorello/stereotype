// Backdrops behind the faces: original patterns in the manner of block-printed wallpaper.
// A profile may set "wallpaper" and "colorway"; otherwise both follow from its slug.

// ground = the paper, ink = the main print, accent = the second block.
export const colorways = {
  coral: { ground: '#e56f7e', ink: '#f7dbe8', accent: '#6857a6' },
  cobalt: { ground: '#3f62b5', ink: '#dfe8fb', accent: '#f29a7e' },
  sage: { ground: '#8fae8b', ink: '#f1f0dc', accent: '#3f6650' },
  marigold: { ground: '#e9a93c', ink: '#fdf0cf', accent: '#b4523c' },
  plum: { ground: '#7a4673', ink: '#f0cfe0', accent: '#e8a04f' },
  teal: { ground: '#2f8c8a', ink: '#d6f0e8', accent: '#f4c95d' },
  lilac: { ground: '#b7a4da', ink: '#f6f0fc', accent: '#d9566b' },
}

// Draw `shape` turned `count` times around x,y.
const around = (x, y, count, shape, turn = 0) =>
  Array.from({ length: count }, (_, i) => `<g transform="translate(${x} ${y}) rotate(${turn + (360 / count) * i})">${shape}</g>`).join('')

// Repeat a motif at each point, so anything crossing an edge continues on the other side.
const at = (points, motif) => points.map(([x, y]) => `<g transform="translate(${x} ${y})">${motif}</g>`).join('')
const corners = (w, h) => [[0, 0], [w, 0], [0, h], [w, h]]

export const wallpapers = {
  rosette: {
    width: 160, height: 160,
    draw: ({ ink, accent }) => {
      const flower =
        around(0, 0, 12, `<path d="M0-10C-11-18-10-32-4-30Q-2-36 0-32Q2-36 4-30C10-32 11-18 0-10Z" fill="${ink}"/>`) +
        around(0, 0, 12, `<path d="M0-12Q-5-21 0-27Q5-21 0-12Z" fill="${accent}"/>`) +
        around(0, 0, 8, `<path d="M0-3C-7-8-6-16 0-15C6-16 7-8 0-3Z" fill="${accent}"/>`, 22) +
        `<circle r="5" fill="${ink}"/>`
      const sprig =
        around(0, 0, 4, `<path d="M0-4V-27" stroke="${ink}" stroke-width="2"/><path d="M0-30q-6 5 0 11q6-6 0-11ZM0-14q-9-9-13-3q4 7 13 3ZM0-14q9-9 13-3q-4 7-13 3Z" fill="${ink}"/>`) +
        around(0, 0, 4, `<circle cy="-18" r="2.600" fill="${ink}"/>`, 45) +
        `<circle r="5" fill="${ink}"/>`
      return at([...corners(160, 160), [80, 80]], flower) + at([[80, 0], [80, 160], [0, 80], [160, 80]], sprig)
    },
  },
  sprig: {
    width: 56, height: 72,
    draw: ({ ink, accent }) => {
      const sprig =
        `<path d="M0 15V-8" stroke="${ink}" stroke-width="2.400"/>` +
        `<path d="M0 6q-12 0-12-11q10 0 12 11ZM0 6q12 0 12-11q-10 0-12 11ZM0-3q-9-2-8-11q8 2 8 11ZM0-3q9-2 8-11q-8 2-8 11Z" fill="${ink}"/>` +
        `<path d="M0-18q-6 6 0 11q6-5 0-11Z" fill="${accent}"/>`
      return at([[28, 36], ...corners(56, 72)], sprig)
    },
  },
  trellis: {
    width: 88, height: 88,
    draw: ({ ink, accent }) => {
      const bloom = around(0, 0, 6, `<ellipse cy="-9" rx="5" ry="8" fill="${ink}"/>`) + `<circle r="5.500" fill="${accent}"/>`
      const bud = around(0, 0, 4, `<path d="M0-2q-6-6 0-13q6 7 0 13Z" fill="${accent}"/>`) + `<circle r="2.500" fill="${ink}"/>`
      return (
        `<path d="M0 0L88 88M88 0L0 88" stroke="${ink}" stroke-width="7" fill="none"/>` +
        `<path d="M0 0L88 88M88 0L0 88" stroke="${accent}" stroke-width="2" stroke-dasharray="3 5" fill="none"/>` +
        at([[44, 44], ...corners(88, 88)], bloom) +
        at([[44, 0], [44, 88], [0, 44], [88, 44]], bud)
      )
    },
  },
  vine: {
    width: 96, height: 120,
    draw: ({ ink, accent }) => {
      const leaf = (x, y, turn) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 0Q-10-9 0-22Q10-9 0 0Z" fill="${ink}"/>`
      const flower = around(0, 0, 5, `<circle cy="-8" r="6" fill="${ink}"/>`) + `<circle r="5" fill="${accent}"/>`
      return (
        `<path d="M30 0C54 30 54 30 30 60S6 90 30 120" fill="none" stroke="${ink}" stroke-width="3.500"/>` +
        leaf(45, 22, 70) + leaf(46, 40, 125) + leaf(15, 82, -70) + leaf(14, 100, -125) +
        at([[30, 60]], flower) +
        `<path d="M70 0V120M84 0V120" stroke="${accent}" stroke-width="3"/>` +
        [10, 30, 50, 70, 90, 110].map((y) => `<circle cx="77" cy="${y}" r="3.500" fill="${ink}"/>`).join('')
      )
    },
  },
  fan: {
    width: 72, height: 72,
    draw: ({ ink, accent }) => {
      const fan =
        [30, 22, 14].map((r, i) => `<path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${i === 1 ? accent : ink}" stroke-width="4"/>`).join('') +
        `<path d="M-6 0A6 6 0 0 1 6 0Z" fill="${ink}"/>`
      return at([[36, 36], [0, 72], [72, 72], [36, 108], [0, 0], [72, 0]], fan)
    },
  },
}

const hash = (text) => [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)

// CSS variables, so each place decides how large the print is.
export function wallpaperStyle({ slug, wallpaper, colorway }) {
  const designs = Object.keys(wallpapers)
  const colors = Object.keys(colorways)
  const { width, height, draw } = wallpapers[wallpaper] ?? wallpapers[designs[hash(slug) % designs.length]]
  const palette = colorways[colorway] ?? colorways[colors[hash(`${slug}~`) % colors.length]]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${draw(palette)}</svg>`
  return {
    '--ground': palette.ground,
    '--paper': `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    '--repeat': width / 160,
  }
}
