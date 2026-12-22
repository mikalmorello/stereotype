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
  "slug": "sam",
  "name": "Sam",
  "photo": "people/sam",
  "alt": "Neutral description of the picture",
  "playlist": "https://open.spotify.com/playlist/...",
  "blurb": "Optional, up to 100 characters.",
  "colors": ["#f2b134", "#8a5236"],
  "likes": ["odette"],
  "pattern": "waves",
  "published": true
}
```

`pattern` is optional and picks the background shown while music plays; the choices are in `src/lib/patterns.js`.

`photo` is a Cloudinary key; set the `VITE_CLOUDINARY_CLOUD_NAME` variable in the repo (and `.env` locally). Get the person's permission before publishing. The build fails if an entry is invalid.
