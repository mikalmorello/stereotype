import { backdrops } from './backdrops.js'

// Real photos or the drawn faces: a site setting, not something visitors choose.
export const DRAWN_FACES = false

// The photo, alt text and colors to show. People without a drawn face keep their photo;
// a cutout stands in for the photo and takes its colors from the backdrop.
export function pictureOf(profile, isDrawn) {
  if (isDrawn && profile.drawn) return profile.drawn
  if (!profile.cutout) return profile
  return { ...profile, photo: profile.cutout, colors: backdrops[profile.backdrop] }
}
