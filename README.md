# Stereotype

Find new music through people.

```bash
npm install
npm run dev
```

Pushing to `main` deploys to GitHub Pages. In the repo, set Settings → Pages → Source to **GitHub Actions** once.

## Adding a person
Add an entry to `src/data/profiles.json`:

```json
{
  "slug": "lantern-otter",
  "name": "Sam",
  "role": "user",
  "photo": "people/sam",
  "alt": "Neutral description of the picture",
  "playlist": "https://open.spotify.com/playlist/...",
  "blurb": "Optional, up to 100 characters.",
  "colors": ["#f2b134", "#8a5236"],
  "likes": ["maple-owl"],
  "pattern": "waves",
  "published": true
}
```

`slug` is the link: run `npm run handle` for a new one. It never uses the person's name.

`role` is `user`, `admin` or `test`. To take all test users off the site, set `BETA` to `false` in `src/lib/site.js`. That also removes the Beta tag.

`pattern` is optional and picks the background shown while music plays; the choices are in `src/lib/patterns.js`.

Test users may use a stock photo (`unsplash/photo-...`, with its page in `credit`). An optional `drawn` face (`photo`, `alt`, `colors`) shows when `DRAWN_FACES` in `src/lib/look.js` is on or the photo fails to load.

`photo` is a Cloudinary key; set the `VITE_CLOUDINARY_CLOUD_NAME` variable in the repo (and `.env` locally). Get the person's permission before publishing. The build fails if an entry is invalid.

The live site reads from Firestore and uses this file only as a fallback, so after editing it run `node scripts/push-profiles.js`.
