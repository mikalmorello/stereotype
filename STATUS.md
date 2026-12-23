# Status

Updated 2026-12-23. This carries context between sessions: read it first, update it when things change.

## Waiting on the owner
Ask for one thing at a time, and confirm it is done before the next.

Nothing right now.

Next, from the iMac session:
1. Replace the nine hidden photos (head cut off at the top). Unsplash's website refuses automated search, so use the browser. Then run `node scripts/push-profiles.js`.
2. Cloudinary: move the photos there.

## Tasks
| Task | Status | Next step |
| --- | --- | --- |
| User roles (`user`, `admin`, `test`) | Done | `SHOW_TEST_USERS` in `src/lib/profiles.js` hides test users |
| Test profile tag | Done | |
| Real photos for test users | Done | |
| Rule out AI photos | Done | All 40 stock photos are from before August 2022; the build rejects newer ones |
| Animated switch and fallback | Done | |
| Photo blinking out when a profile opens | Fixed | The wall photo stays up until the large one is ready |
| Readable links (`lantern-otter`) | Done | `npm run handle` makes one. Letting people reroll needs accounts |
| Firebase project and empty database | Done | `stereotype-c5a73`, free plan, locked |
| Move profiles into Firebase | Done | The site reads from it, with `profiles.json` as fallback. After editing that file, run `node scripts/push-profiles.js` |
| Remove photo backgrounds | Done | All shown profiles are cut out, the two portraits without flowers; `kite-turtle`, `satellite-firefly` and `puddle-crane` are unpublished, plus ten with a cropped head (looser framing could bring them back). Cut out on a hosted GitHub Mac |
| Polish interactions | Proposed | `openspec/changes/polish-interactions` |
| Custom domain | Later | Ideas in `docs/domains.md` |
| Confirm Cloudinary has no card on file | Not checked | On its billing page |
| Host photos on Cloudinary | Waiting on owner | Cutouts are served from the repo until then |
| Spotify playlists for Clementine and Juniper | Done | Linked, two example songs each. Songs added in Spotify show up on the site by themselves |
| Country outline on profiles (where someone is from) | Phase two | `openspec/changes/add-country-outline`: has open questions |

## Decided
- Photos go to Cloudinary, not Firebase.
- Services stay on free plans with no card, so they stop at a limit and never bill.
- Use the current long-term Node release (`.nvmrc`); do not stay on old versions.
- From a phone, use Remote Control on the iMac session and dictate with the message box microphone.
- Firebase, not Supabase: free Supabase projects pause after a week without activity.
- No AI-generated photos. Stock photos are for test users only and must not launch as members.
- No names or personal details in links or on the site.
- Browser work happens in the owner's own Chrome, not the Claude app's browser.
- Website work happens in this code project, not in a general chat.
- Keep the drawn faces.
- Keep using the existing tools and methods unless there is a specific reason to change.
