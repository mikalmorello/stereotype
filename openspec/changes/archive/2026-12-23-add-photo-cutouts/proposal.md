## Why
Photos need one consistent look: the person cut out, on the site's own backdrop.

## What Changes
- Backgrounds removed from the 40 test photos with macOS Vision (`npm run cutouts`), free and on-device, as for the first two portraits
- Cutouts live in `public/people/` for now and move to Cloudinary later
- Each person stands on a shade from one coordinated set (`src/lib/backdrops.js`)
- `src/lib/images/unsplash.js` goes away once nothing uses it

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-view`

## Impact
The tool runs on a hosted GitHub Mac (`.github/workflows/cutouts.yml` on the `claude/cutouts-run` branch). The two finished portraits stay as they are; their originals, cutouts and
the flower backdrop tool are in `playground/` on that Mac, which is not in the repo.
Decided: the 40 stand on the plain backdrop for now. The flower backdrop tried on the two
portraits was dropped; they stand on plain backdrop colors too.
