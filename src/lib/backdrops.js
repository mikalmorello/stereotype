// The one set of colors people stand on. Each family runs from a lighter shade to a
// deeper one, all muted to about the same strength so any neighbors sit well together.
export const backdrops = {
  terracotta: ['#d68a6c', '#a9573f'],
  sand: ['#d9b48c', '#b08257'],
  ochre: ['#dcab54', '#ab7a2c'],
  rose: ['#d9929c', '#ab5d6c'],
  plum: ['#a98bb0', '#74577f'],
  slate: ['#8ca2bb', '#556d8a'],
  teal: ['#74a9a6', '#3f7476'],
  sage: ['#a3b18f', '#6b7c5b'],
}

export const backdropStyle = (name) => {
  if (!backdrops[name]) return undefined
  const [light, deep] = backdrops[name]
  return { '--backdrop': `linear-gradient(170deg, ${light}, ${deep})` }
}
