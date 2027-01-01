# Status

Updated 2026-12-28. This carries context between sessions: read it first, update it when things change.

Things still to do are in `TASKS.md`, grouped by type.

## Waiting on the owner
Ask for one thing at a time, and confirm it is done before the next.

The list is in `docs/imac-checklist.md`.


## Tasks
| Task | Status | Next step |
| --- | --- | --- |
| User roles (`user`, `admin`, `test`) | Done | `BETA` in `src/lib/site.js` hides test users |
| Test profile tag | Done | |
| Real photos for test users | Done | |
| Rule out AI photos | Done | All 40 stock photos are from before August 2022; the build rejects newer ones |
| Animated switch and fallback | Done | |
| Photo blinking out when a profile opens | Fixed | The wall photo stays up until the large one is ready |
| Readable links (`lantern-otter`) | Done | `npm run handle` makes one. Letting people reroll needs accounts |
| Firebase project and empty database | Done | `stereotype-c5a73`, free plan, locked |
| Move profiles into Firebase | Done | The site reads from it, with `profiles.json` as fallback. After editing that file, run `node scripts/push-profiles.js` |
| Remove photo backgrounds | Done | All shown profiles are cut out, the two portraits without flowers; `kite-turtle`, `satellite-firefly` and `puddle-crane` are unpublished, plus `compass-goldfinch` (cropped head). Nine other cropped photos were replaced and cut out on the iMac |
| Polish interactions | Done | Swipe was only checked with simulated touches; try it on a phone |
| Opening a person, and back | Smoothed 2026-12-28 | Return travels as one card; glow arrives after the picture; menu close no longer jumps. Filmed frame by frame in Chrome. A short pause still shows on some first opens (3 of 10 in a headless test); owner still has to judge the feel, and a real phone is untried |
| Preview: move first, fill in after | Waiting on owner | Only with `?try=light` on the address; normal visits unchanged. Keep or remove (`src/lib/preview.js`) once decided. No clear speed gain in headless timing; judge by eye |
| Animation rules | Waiting on owner | [Proposed rules and walk-through](https://claude.ai/artifact/7D3LGwAQNVc7JG981aMrpp), to review 2026-12-29. Also fixed 2026-12-28: phones show the whole picture, and saved color no longer replays between people |
| Preview: Saved page layout | Waiting on owner | [Side column and larger portraits](https://mikalmorello.github.io/stereotype/favorites/?try=saved); the normal page is unchanged. Keep or remove once decided. Owner still has design work to do on it |
| Accessibility audit and animations switch | Done | Not tried with a real screen reader; the owner chose to skip that |
| Menu, About, usage rights and privacy | Done | `/rights` is a plain-language draft, not checked by a lawyer |
| Menu page transitions, heart on saved people | Done | First pass; the owner may restyle |
| Beta switch | Done | `BETA` in `src/lib/site.js` |
| Donations | Built, hidden; phase two | Needs an account and `DONATE_URL` |
| Database rules that refuse unlimited lists | Done | 24 checks passed; published 2026-12-24. Spark plan confirmed |
| Custom domain | Later | Ideas in `docs/domains.md` |
| Host photos on Cloudinary | Done | Free plan, no card shown (checked 2026-12-23). Folder `stereotype`, public ID is the file name. Upload a new cutout there before publishing it |
| Spotify playlists for Clementine and Juniper | Done | Linked, two example songs each. Songs added in Spotify show up on the site by themselves |
| Accounts, first slice | Live at `/account`; sign in, create with photo, change, delete and sign out checked on the iMac 2026-12-28 (one create failed once, worked on retry); phone not tried | `openspec/changes/add-accounts` |
| Firebase web key limited to the site | Done 2026-12-28 | Allows `mikalmorello.github.io`, the `firebaseapp.com` sign-in address and `localhost:5173`. Add any new domain in Google Cloud, Credentials, or sign-in breaks |
| Icon-only menu and saved buttons, wavy saved backdrop | Live | Owner to try on a phone |
| Voice intro for a playlist (5 to 6 seconds) | Later, needs accounts | `openspec/changes/add-voice-intro` |
| Phase out Spotify | Later | Its embed may play only previews. Test any replacement on real devices before building |
| Site name links home | Done 2026-12-31 | On every page with the header, the wall and saved page included (`Brand.jsx`) |
| Load more on the wall and saved list | Done | 24 at a time |
| Read people in batches | Done | The `<= 24` limit in `firestore.rules` still needs publishing from the iMac |
| Live site check, 2026-12-28 | Done | No errors found; loads with the database blocked. Cloudinary photos could not be checked from the cloud |
| Hide broken playlists | Planned | `openspec/changes/add-playlist-check`, waiting on three answers |
| Country outline on profiles (where someone is from) | Phase two | `openspec/changes/add-country-outline`: has open questions |

## Decided
- Browsing never needs sign-in. Signing in is only for an account, so saved things persist.
- Spotify's embedded player may play only 30-second previews, even signed in (seen on the owner's iPad). No log-in banner. Phasing Spotify out later is likely.
- Accounts use Google sign-in, not Spotify: Spotify allows five people without a registered business.
- Funded by donations only, no ads.
- AI may find and describe the site, but not collect the profiles or train on them.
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
