# Tools

What this project runs on. Update it whenever a tool or service is added, dropped or switched.

| Tool | Used for | Status | Cost |
| --- | --- | --- | --- |
| React, React Router, Vite, Sass | The site itself | In use | Free |
| GitHub Pages and Actions | Hosting; builds, checks and deploys every push to `main` | In use | Free |
| Node.js 26 (`.nvmrc`) | Runs the build and scripts, here and in GitHub Actions | In use | Free |
| OpenSpec | Specs and planned changes, in `openspec/` | In use | Free |
| Spotify embed | Playlists and the player on profiles. No login or key | In use | Free |
| Google Analytics | Counting visits, from `public/analytics.js` | In use | Free |
| Formspree | Contact form messages, through the shared `public/contact-form.js` | In use | Free plan, 50 messages a month across all sites |
| Google Fonts | Familjen Grotesk | In use | Free |
| Unsplash | Stock photos for test users only | Until photos move to Cloudinary | Free |
| macOS Vision | Removing photo backgrounds, on the Mac (`npm run cutouts`) | In use | Free |
| Firebase (Firestore) | Database for profiles, later accounts. Project `stereotype-c5a73` | The site reads profiles from it; the JSON file is the fallback | Free Spark plan, no card |
| Firebase Authentication (with the `firebase` package) | Google sign-in for accounts | Loaded only on `/account` | Free on Spark, no card |
| SoundCloud oEmbed | Checks that a playlist link is a public playlist | Used on `/account`; no key | Free |
| Firebase emulator (`firebase-tools`, run with `npx`) | Tests the database rules locally (`npm run test:rules`, needs Java) | In use | Free |
| Cloudinary | Hosting photos, on the existing account | In use (profile cutouts) | Free plan, no card |

Ruled out: Supabase (free projects pause after a week without activity) and AI-generated photos.

Never put passwords or private keys in this repo; it is public.
