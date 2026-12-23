// Backdrops behind the faces: original patterns in the manner of block-printed wallpaper.
// A profile may set "wallpaper" and "colorway"; otherwise both follow from its slug.

// ground = the paper, ink = the main print, accent = the second block.
// One family of pink, purple and teal, so any two neighbours sit well together.
export const colorways = {
  coral: { ground: '#de7480', ink: '#f2dbea', accent: '#72619f' },
  rose: { ground: '#e39aa8', ink: '#fbeef4', accent: '#72619f' },
  lavender: { ground: '#a897c4', ink: '#f6ecf6', accent: '#5f5089' },
  violet: { ground: '#72619f', ink: '#f2dbea', accent: '#de7480' },
  teal: { ground: '#4f8c93', ink: '#f2dbea', accent: '#5f5089' },
}

// Shapes are built from small functions so each print can carry fine, block-cut detail.
const n = (v) => Math.round(v * 10) / 10
const place = (x, y, turn, shape, scale = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${turn}) scale(${scale})">${shape}</g>`
const around = (x, y, count, shape, turn = 0) =>
  Array.from({ length: count }, (_, i) => place(x, y, turn + (360 / count) * i, shape)).join('')
const dot = (x, y, r, fill) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`
const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
const dots = (points, r, fill) => points.map(([x, y]) => dot(x, y, r, fill)).join('')

// A lacy leaf pointing up from 0,0: scalloped edge with veins cut back to the paper.
function leaf(length, wide, fill, cut, lobes = 4) {
  const side = (s) => Array.from({ length: lobes }, (_, i) => {
    const t = (i + 1) / lobes
    const half = (u) => s * wide * Math.sin(Math.PI * Math.min(u, 0.96)) ** 0.7
    const mid = t - 0.45 / lobes
    return `Q${n(half(mid) * 1.55)} ${n(-length * (mid - 0.02))} ${n(half(t) * 0.55)} ${n(-length * t)}`
  })
  const right = side(1).join('')
  const left = Array.from({ length: lobes }, (_, i) => {
    const t = 1 - (i + 1) / lobes
    const half = (u) => -wide * Math.sin(Math.PI * Math.max(u, 0.04)) ** 0.7
    return `Q${n(half(t + 0.55 / lobes) * 1.55)} ${n(-length * (t + 0.6 / lobes))} ${n(half(t) * 0.55)} ${n(-length * t)}`
  }).join('')
  const veins = [0.28, 0.48, 0.68].map((t) =>
    `M0 ${n(-length * t)}q${n(wide * 0.3)} ${n(-length * 0.03)} ${n(wide * 0.62)} ${n(-length * 0.13)}` +
    `M0 ${n(-length * t)}q${n(-wide * 0.3)} ${n(-length * 0.03)} ${n(-wide * 0.62)} ${n(-length * 0.13)}`).join('')
  return `<path d="M0 0${right}${left}Z" fill="${fill}"/>` + line(`M0 0Q1 ${n(-length * 0.5)} 0 ${n(-length * 0.86)}${veins}`, cut, 0.9)
}

// A petal with a pinked, carnation-like edge.
const petal = (r, half, fill) =>
  `<path d="M0 0C${-half * 0.5} ${-r * 0.4} ${-half} ${-r * 0.62} ${-half} ${-r * 0.82}` +
  `Q${-half * 0.9} ${-r} ${-half * 0.5} ${-r * 0.9}Q${-half * 0.3} ${-r * 1.08} 0 ${-r * 0.93}` +
  `Q${half * 0.3} ${-r * 1.08} ${half * 0.5} ${-r * 0.9}Q${half * 0.9} ${-r} ${half} ${-r * 0.82}` +
  `C${half} ${-r * 0.62} ${half * 0.5} ${-r * 0.4} 0 0Z" fill="${fill}"/>`

// A layered flower head; the second block is printed a hair off the first.
function bloom(r, { ground, ink, accent }) {
  const k = r / 40
  return place(0, 0, 0,
    around(1.4, 1.2, 11, petal(41, 12, accent)) +
    around(0, 0, 11, petal(39, 11, ink) + line('M0-20V-33M-3-23Q-5-28-7-32M3-23Q5-28 7-32', accent, 1.2)) +
    around(0, 0, 11, dot(0, -37, 1.4, accent), 16) +
    around(0, 0, 9, petal(27, 8.5, accent) + line('M0-10V-22M-2-13L-4-20M2-13L4-20', ink, 0.9), 12) +
    around(0, 0, 8, petal(17, 6, ink) + line('M0-5V-13', accent, 0.9)) +
    around(0, 0, 8, dot(0, -8.5, 1.5, accent), 22) +
    dot(0, 0, 6.5, accent) + dot(0, 0, 3.6, ink) + around(0, 0, 6, dot(0, -1.9, 0.8, ground)) , k)
}

// A curling stem with leaves along it, ending in a bud.
function spray({ ground, ink, accent }) {
  return (
    line('M0 0C2-14-4-26 4-40M1-14q10-2 13-10M-1-24q-10-1-13-11', ink, 1.6) +
    place(0, -8, -68, leaf(21, 7, ink, ground)) + place(1, -13, 66, leaf(20, 7, ink, ground)) +
    place(-1, -28, -38, leaf(16, 5, ink, ground, 3)) + place(1, -30, 44, leaf(15, 5, ink, ground, 3)) +
    place(4, -40, 6, leaf(18, 6, ink, ground, 3) + dot(0, -21, 1.8, accent)) +
    dots([[14, -25], [17, -21], [13, -20], [-14, -36], [-18, -33], [-12, -41]], 1.7, ink)
  )
}

export const wallpapers = {
  rosette: {
    width: 240, height: 240,
    draw: (c) => {
      const { ground, ink, accent } = c
      const star =
        around(0, 0, 4, line('M0-6V-30M0-20q7-1 9-8M0-20q-7-1-9-8M0-12q9 0 13-6M0-12q-9 0-13-6', ink, 1.8) +
          place(0, -27, 0, leaf(13, 4.5, ink, ground, 3)) + dot(9.5, -29, 2, ink) + dot(-9.5, -29, 2, ink)) +
        around(0, 0, 4, place(0, -7, 0, leaf(22, 6.5, ink, ground, 3)) + dot(0, -33, 2.2, ink) + dot(0, -38, 1.2, ink), 45) +
        around(0, 0, 8, dot(0, -10, 1.7, accent), 22) + dot(0, 0, 4.5, ink) + dot(0, 0, 2, accent)
      return (
        place(40, 80, 45, spray(c), 1.45) + place(200, 160, 225, spray(c), 1.45) +
        place(200, 80, -45, spray(c), 1.45) + place(40, 160, 135, spray(c), 1.45) +
        place(120, 0, 0, star) + place(0, 120, 0, star) +
        place(0, 0, 8, bloom(40, c)) + place(120, 120, -8, bloom(43, c)) +
        dots([[120, 52], [126, 57], [114, 58], [52, 120], [58, 126], [60, 115], [188, 120], [182, 114], [181, 126], [120, 188], [114, 182], [126, 183]], 1.8, ink)
      )
    },
  },
  sprig: {
    width: 128, height: 160,
    draw: ({ ground, ink, accent }) => {
      const sprig =
        line('M0 34C-3 18 3 6 0-12M0 16q-10-2-15-12M0 8q10-2 15-12', ink, 1.5) +
        place(0, 30, -72, leaf(22, 7, ink, ground)) + place(0, 26, 72, leaf(22, 7, ink, ground)) +
        place(-1, 14, -42, leaf(17, 5, ink, ground, 3)) + place(1, 10, 42, leaf(17, 5, ink, ground, 3)) +
        place(-15, 4, -20, around(0, 0, 6, petal(8, 3.4, ink)) + dot(0, 0, 2, accent)) +
        place(15, -4, 20, around(0, 0, 6, petal(8, 3.4, ink)) + dot(0, 0, 2, accent)) +
        place(0, -22, 0, around(1, 1, 7, petal(15, 5.5, accent)) + around(0, 0, 7, petal(13.5, 4.6, ink)) +
          around(0, 0, 7, dot(0, -6, 1.1, accent), 25) + dot(0, 0, 3, accent)) +
        dots([[-7, -40], [0, -44], [7, -40], [-22, 16], [22, 9]], 1.3, ink)
      const speck = around(0, 0, 4, place(0, -2, 0, leaf(9, 3, ink, ground, 2))) + dot(0, 0, 1.6, accent)
      return (
        place(32, 40, -6, sprig) + place(96, 120, 6, sprig) +
        place(96, 36, 0, speck) + place(32, 118, 45, speck) +
        dots([[64, 0], [64, 80], [0, 80], [0, 0], [66, 40], [62, 118]], 1.5, ink)
      )
    },
  },
  trellis: {
    width: 176, height: 176,
    draw: (c) => {
      const { ground, ink, accent } = c
      const run = [[0, 0, -45], [88, 88, -45], [88, 0, 45], [0, 88, 45]]
      const garland = run.map(([x, y, turn]) => place(x, y, turn + 180,
        line('M0 0C9 20-9 40 0 62S8 100 0 124', ink, 1.7) +
        [18, 34, 50, 74, 90, 106].map((t, i) => place(0, t, i % 2 ? 58 : -58, leaf(15, 5, ink, ground, 3)) + dot(i % 2 ? 7 : -7, t + 8, 1.4, accent)).join(''))).join('')
      const knot = bloom(19, c)
      const bud =
        around(0, 0, 4, place(0, -3, 0, leaf(17, 5.5, ink, ground, 3)), 45) +
        around(0, 0, 4, petal(13, 5, accent) + dot(0, -17, 1.6, ink)) + dot(0, 0, 3, ink)
      return (
        garland +
        [[0, 0], [88, 88]].map(([x, y]) => place(x, y, 0, knot)).join('') +
        [[88, 0], [0, 88]].map(([x, y]) => place(x, y, 10, bloom(16, c))).join('') +
        [[44, 0], [0, 44], [132, 88], [88, 132]].map(([x, y]) => place(x, y, 0, dot(0, 0, 2, ink))).join('') +
        [[88, 44], [44, 88], [132, 0], [0, 132]].map(([x, y]) => place(x, y, 0, bud, 0.8)).join('') +
        [[44, 44], [132, 132], [132, 44], [44, 132]].map(([x, y]) => dots([[x, y - 5], [x - 5, y + 3], [x + 5, y + 3]], 1.6, ink)).join('')
      )
    },
  },
  vine: {
    width: 144, height: 192,
    draw: (c) => {
      const { ground, ink, accent } = c
      const stem = line('M48 0C86 40 86 56 48 96S10 152 48 192', ink, 2.4) + line('M52 0C90 40 90 56 52 96S14 152 52 192', accent, 1)
      const leaves = [
        [62, 18, 20], [70, 34, 112], [76, 58, 50], [70, 70, 150], [58, 84, -112],
        [34, 114, -20], [26, 130, -112], [20, 154, -50], [26, 166, -150], [38, 180, 112],
      ].map(([x, y, turn], i) => place(x, y, turn, leaf(i % 3 ? 20 : 26, i % 3 ? 7 : 8.5, ink, ground))).join('')
      const tendrils = line('M70 46q22-4 20-18q-10-6-10 5M26 142q-22 4-20 18q10 6 10-5', ink, 1.2)
      return (
        stem + leaves + tendrils +
        place(48, 96, 0, bloom(27, c)) + place(80, 46, 14, bloom(13, c)) + place(16, 142, -14, bloom(13, c)) +
        line('M112 0V192M134 0V192', accent, 2.4) + line('M117 0V192M129 0V192', ink, 0.8) +
        Array.from({ length: 8 }, (_, i) => place(123, i * 24 + 12, 0,
          around(0, 0, 4, place(0, -1, 0, leaf(8, 2.8, ink, ground, 2))) + dot(0, 0, 1.4, accent) + dot(0, 12, 1.5, ink))).join('') +
        dots([[100, 110], [104, 117], [97, 119], [14, 40], [20, 46], [10, 49], [88, 170], [94, 164]], 1.6, ink)
      )
    },
  },
  fan: {
    width: 160, height: 160,
    draw: (c) => {
      const { ground, ink, accent } = c
      const palm =
        [-78, -52, -26, 0, 26, 52, 78].map((turn) => place(0, 0, turn, leaf(turn ? 40 - Math.abs(turn) / 10 : 46, 6, ink, ground, 5) + dot(0, -50 + Math.abs(turn) / 10, 1.6, ink))).join('') +
        [-65, -39, -13, 13, 39, 65].map((turn) => place(0, 0, turn, line('M0-12V-31', accent, 1.4) + dot(0, -34, 2.4, accent))).join('') +
        `<path d="M-13 2A13 13 0 0 1 13 2Z" fill="${accent}"/>` + line('M-17 3A17 17 0 0 1 17 3', ink, 1.6) +
        line('M0 3C-2 12-12 14-15 9M0 3C2 12 12 14 15 9M0 3v14', ink, 1.3)
      return (
        place(40, 56, 0, palm) + place(120, 136, 0, palm) +
        place(120, 40, 0, bloom(17, c)) + place(40, 120, 0, bloom(17, c)) +
        around(120, 40, 4, place(0, -18, 0, leaf(14, 4.5, ink, ground, 3)), 45) +
        around(40, 120, 4, place(0, -18, 0, leaf(14, 4.5, ink, ground, 3)), 45) +
        dots([[80, 16], [80, 96], [0, 16], [0, 96], [76, 76], [84, 84], [156, 156], [4, 4]], 1.7, ink)
      )
    },
  },
}

// Flecks where the paint did not take, so it reads as printed by hand.
function grain(width, height, { ground, ink }) {
  let seed = 11
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: Math.round((width * height) / 110) }, (_, i) =>
    `<circle cx="${n(next() * width)}" cy="${n(next() * height)}" r="${n(0.4 + next() * 0.9)}" fill="${i % 3 ? ground : ink}" opacity=".45"/>`).join('')
}

// The motif is stamped on all sides too, so whatever crosses an edge carries over.
const made = new Map()
function paper(design, color) {
  const key = `${design}-${color}`
  if (!made.has(key)) {
    const { width, height, draw } = wallpapers[design]
    const palette = colorways[color]
    const stamps = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => `<use href="#m" x="${i * width}" y="${j * height}"/>`)).join('')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><g id="m">${draw(palette)}</g></defs>${stamps}${grain(width, height, palette)}</svg>`
    made.set(key, `url("data:image/svg+xml,${encodeURIComponent(svg)}")`)
  }
  return made.get(key)
}

const hash = (text) => [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)

// CSS variables, so each place decides how large the print is.
export function wallpaperStyle({ slug, wallpaper, colorway }) {
  const designs = Object.keys(wallpapers)
  const colors = Object.keys(colorways)
  const design = Object.hasOwn(wallpapers, wallpaper) ? wallpaper : designs[hash(slug) % designs.length]
  const color = Object.hasOwn(colorways, colorway) ? colorway : colors[hash(`${slug}~`) % colors.length]
  return {
    '--ground': colorways[color].ground,
    '--paper': paper(design, color),
    '--repeat': wallpapers[design].width / 160,
  }
}
