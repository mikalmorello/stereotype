# Status

Updated 2026-12-23. This is the one place that carries context between sessions.

## Done today
- Roles on every profile: `user`, `admin`, `test`. All 42 are `test`; `SHOW_TEST_USERS` in `src/lib/profiles.js` hides them.
- Real Unsplash photos for the 40 drawn people, a "Test profile" tag, an Animated switch, drawn faces as fallback.
- Links are word pairs such as `lantern-otter`, not first names. New one: `npm run handle`.
- Firebase project `stereotype-c5a73` with an empty, locked Firestore database.

## Open
- **First: rule out AI photos.** The owner thinks some look fake, `puddle-crane` for one. Upload dates, read from the photo keys:
  - 22 are from July 2022 or earlier, before realistic AI photos were common, so very likely real. `puddle-crane` is from September 2021.
  - 18 are from 2023 or later and unconfirmed: `clover-badger`, `balloon-pelican`, `bonfire-koala`, `comet-swan`, `kite-turtle`, `maple-newt`, `satellite-firefly`, `sundial-quail`, `thimble-chickadee`, `quartz-starfish`, `paper-robin`, `parasol-bluebird`, `origami-puffin`, `puzzle-albatross`, `marble-gazelle`, `harbor-tern`, `pebble-finch`, `tulip-warbler`.
  - Check each `credit` page for camera details and the photographer's other work, or swap for older photos. Do this before the cutouts.
- Database: `openspec/changes/add-database`
- Cutouts and Cloudinary: `openspec/changes/add-photo-cutouts`
- Two Spotify playlists exist for Clementine and Juniper. Link each one once it has songs and the owner says which is whose.
- Let people reroll their link, once accounts exist.

## Decided
- Firebase, not Supabase: free Supabase projects pause after a week without activity.
- No AI-generated photos. Stock photos are for test users only and must not launch as members.
- No names or personal details in links or on the site.
- Browser work happens in the owner's own Chrome, not the Claude app's browser.
- Keep the drawn faces.
