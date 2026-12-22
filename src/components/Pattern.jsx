import { defaultPattern, patterns } from '../lib/patterns.js'

// The tile is used as a mask, so the color comes from CSS.
export default function Pattern({ name }) {
  const { width, height, drift, seconds, tile } = patterns[name] ?? patterns[defaultPattern]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${tile}</svg>`
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

  return (
    <div className="pattern" aria-hidden="true">
      <span
        style={{
          inset: `-${height}px -${width}px`,
          maskImage: mask,
          WebkitMaskImage: mask,
          '--drift-x': `${drift[0]}px`,
          '--drift-y': `${drift[1]}px`,
          '--loop': `${seconds}s`,
        }}
      />
    </div>
  )
}
