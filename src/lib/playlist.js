// Checks a SoundCloud playlist link with SoundCloud itself, which needs no sign-in.
const SHAPE = /^https:\/\/(on\.)?soundcloud\.com\/\S+$/

export const tidyLink = (text) => {
  const link = text.trim()
  if (!link) return ''
  const full = /^https?:\/\//i.test(link) ? link.replace(/^http:/i, 'https:') : `https://${link}`
  // Phone and www addresses are the same pages.
  return full.replace(/^https:\/\/(www|m)\.soundcloud\.com/i, 'https://soundcloud.com')
}

export async function checkPlaylist(link, signal) {
  if (!SHAPE.test(link) || link.length > 300) {
    return { error: 'Paste a SoundCloud link, like soundcloud.com/your-name/sets/playlist-name.' }
  }
  let found
  try {
    const response = await fetch(`https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(link)}`, { signal })
    if (!response.ok) return { error: 'SoundCloud can’t find a public playlist there. Check that it isn’t private.' }
    found = await response.json()
  } catch (error) {
    if (error.name === 'AbortError') throw error
    return { error: 'SoundCloud could not be reached. Try again in a moment.' }
  }
  if (!/%2Fplaylists%2F/i.test(found.html ?? '')) {
    return { error: 'That isn’t a playlist. Paste a playlist link, with /sets/ in it.' }
  }
  return { title: found.title }
}
