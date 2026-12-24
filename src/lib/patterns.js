// Background patterns shown while music plays. A profile picks one with "pattern".
// To add or swap one, edit this list: `tile` is SVG drawn in a width x height box that
// repeats seamlessly, `drift` is how far it travels per loop (whole tiles, so no jump).
export const patterns = {
  waves: {
    width: 120, height: 48, drift: [120, 0], seconds: 9,
    tile: '<path d="M0 24Q30 4 60 24T120 24" fill="none" stroke="black" stroke-width="5"/>',
  },
  ripples: {
    width: 90, height: 90, drift: [0, 90], seconds: 14,
    tile: '<circle cx="45" cy="45" r="14" fill="none" stroke="black" stroke-width="4"/><circle cx="45" cy="45" r="32" fill="none" stroke="black" stroke-width="3"/>',
  },
  zigzag: {
    width: 60, height: 40, drift: [-60, 0], seconds: 6,
    tile: '<path d="M0 28L30 12L60 28" fill="none" stroke="black" stroke-width="5"/>',
  },
  dots: {
    width: 44, height: 44, drift: [44, 44], seconds: 8,
    tile: '<circle cx="11" cy="11" r="5"/><circle cx="33" cy="33" r="5"/>',
  },
  bones: {
    width: 90, height: 60, drift: [90, 60], seconds: 16,
    tile: '<g transform="rotate(-30 45 30)"><rect x="31" y="27" width="28" height="6"/><circle cx="31" cy="26" r="5"/><circle cx="31" cy="34" r="5"/><circle cx="59" cy="26" r="5"/><circle cx="59" cy="34" r="5"/></g>',
  },
}

export const defaultPattern = 'waves'
