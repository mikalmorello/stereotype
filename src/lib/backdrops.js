// The one set of colors people stand on. Each family runs from a lighter shade to a
// deeper one, muted so any neighbors sit well together, then has a bold shade for kept people.
export const backdrops = {
  terracotta: ['#d68a6c', '#a9573f', '#c4461b'],
  sand: ['#d9b48c', '#b08257', '#bd7422'],
  ochre: ['#dcab54', '#ab7a2c', '#d18700'],
  rose: ['#d9929c', '#ab5d6c', '#c22f5c'],
  plum: ['#a98bb0', '#74577f', '#7433a6'],
  slate: ['#8ca2bb', '#556d8a', '#2559ad'],
  teal: ['#74a9a6', '#3f7476', '#007c7e'],
  sage: ['#a3b18f', '#6b7c5b', '#4c7a1f'],
}

export const backdropStyle = (name) => {
  if (!backdrops[name]) return undefined
  const [light, deep, bold] = backdrops[name]
  return { '--backdrop': `linear-gradient(170deg, ${light}, ${deep})`, '--bold': bold }
}
