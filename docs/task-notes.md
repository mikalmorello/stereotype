> Background detail. Open work is tracked in `TASKS.md`.

# To-do

The running list, grouped by type. Steps for the owner's Mac: `docs/imac-checklist.md`. Bigger ideas, with subtasks, risks and costs: `docs/plans.md`. Add new items here as they come up; pick them up one at a time.

## Questions for the owner
Left 2026-12-24. Answer any time, one at a time.
1. Does the new wave look right on your phone (height, shape, movement)?
2. Can you try signing in at `/account` on your phone?
- Decided 2026-12-25: during the beta, new accounts are reviewed before going live. With `BETA` off they go live automatically (to build with accounts), and every beta message and element goes.
3. What goes in the space above the wave?
4. Will you design the fix for the headroom on tall screens?

## Design
- [ ] Favicon: design the real one with the custom branding, replacing the placeholder heart (`public/favicon.svg`)
- [ ] Create-an-account page: on a first sign-in, photo, playlist link and short bio are required before an account is made. The photo step should ask for a picture that represents or relates to the playlist. People can also delete their account, which signs them out. First mock-up sent 2026-12-24, awaiting the owner's view. The SoundCloud playlist field needs a hint, a help tip and validation (public playlist, `/sets/` link). Test SoundCloud playback on real devices, signed out, before building: SoundCloud Go tracks play only 30 seconds in embeds.
- [ ] Tall screens: too much space above the person's head, because the picture sits at the bottom of a full-height panel. The owner likes full height. Six mock-ups on 2026-12-24 were all rejected; the owner may design it.
- [ ] Menu, page transitions, saved heart: first pass by Claude; the owner may restyle them.

## Features
- [ ] Phase two: hide (not delete) a profile while its playlist no longer works, and show it again when it does. A regular free check can ask SoundCloud or Spotify whether the link still resolves; how often, and telling the person, still to decide. Plan and questions: `openspec/changes/add-playlist-check`
- [ ] Spoken playlist intro, 5 to 6 seconds (needs accounts): `openspec/changes/add-voice-intro`
- [ ] Country outline on profiles, phase two: `openspec/changes/add-country-outline`
- [ ] Several playlists per person, swapped by time of year, phase two: `openspec/changes/add-seasonal-playlists`
- [ ] Phase two idea: when a playlist ends, suggest the next one, with an option to play it automatically. To check: whether the player says when it ends, and whether phones let the next one start by itself

## Planned (details in `docs/plans.md`)
- [ ] Lock down the profile data
- [ ] Donations (phase two)
- [x] Private contact form (Formspree, 2026-12-31)
- [ ] Accounts with Google sign-in (chosen over Spotify login)
- [ ] Admin account (the owner's own Google account): one button per person, opening details, hide, show and delete
- [ ] Checks for inappropriate content
- [ ] Phase two: own domain and hosting, private repo, Cloudflare, AI-drafted photo descriptions, leave beta

## To check later
- [ ] Accounts: sign in for real at `/account` on the phone (computer checked 2026-12-28)
- [ ] Accounts: saving a new account with a photo failed once on 2026-12-28 ("That didn’t work", Firestore network error) and worked on retry. Watch for it
- [ ] Accounts: once, after deleting, the Sign in button did nothing until the page was reloaded. Not yet reproduced by hand
- [ ] Phase two: age verification and a minimum age for accounts (owner, 2026-12-28)
- [ ] SoundCloud playback on real devices, signed out, including paid "Go" songs (30 seconds when embedded)
- [ ] Hiding a profile when its playlist is made private or deleted (only a made-up link was tried)
- [ ] One profile per sign-in, when accounts are built
- [ ] Contact link: send a test message and see that the email arrives
- [ ] Phone layouts and swipe on a real phone

## Standing checks
- [ ] Every so often, look for console errors and warnings on the live site and fix them without needing the owner. To set up once Claude can work without the owner's help

## Ideas (suggested, not yet chosen)
- [ ] Handwritten liner notes on each playlist
- [ ] A "why this song" line per track
- [ ] A visitor counter or guestbook per person
- [ ] Playlists that change look with the season or time of day
- [ ] Curated holiday characters, such as Santa Claus, with music for that time of year. To decide: how their picture is made (no AI images), how they are labeled, and when they show

## Services and setup
- [ ] Phase two: donations. Connect PayPal or Stripe on Ko-fi, set tips to 0%, style the page, then set `DONATE_URL`
- [ ] Before launch, consider swapping the Google sign-in support email for one without your name (Firebase, Authentication)
- [ ] Phase out Spotify (SoundCloud is a candidate, mentioned for account playlists): its embed may play only previews. Test a replacement on real devices first
- [ ] Custom domain (costs money, ask first): `docs/domains.md`

## Later idea: your taste on the Saved page
The Saved page stays its own page. At some point it could look at what the saved people play and say what you're trending towards. Not designed. First check where song data could come from: the Spotify player on the site does not hand us the song list.

## Saved icon (owner design work pending)
Replace or add to the heart with a song-style icon that reads as "your playlist". The wave line image the owner sent is a look to follow. Wait for the owner's design direction before changing the site.
