// Unsplash adapter, for test users only. Crops around the face so heads match in size.
export const unsplashUrl = (key, { width = 900 } = {}) =>
  `https://images.unsplash.com/${key.slice('unsplash/'.length)}?w=${width}&h=${Math.round(width * 1.2)}&fit=facearea&facepad=3.2&q=75&auto=format`
