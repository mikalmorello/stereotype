// Real photos or the drawn faces: a site setting, not something visitors choose.
export const DRAWN_FACES = false

// The photo, alt text and colors to show. People without a drawn face keep their photo.
export const pictureOf = (profile, isDrawn) => (isDrawn && profile.drawn) || profile
