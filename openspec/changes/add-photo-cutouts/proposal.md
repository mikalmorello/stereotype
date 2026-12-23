## Why
Photos need one consistent look: the person cut out, on the site's own backdrop.

## What Changes
- Backgrounds removed from the 40 test photos with macOS Vision (`npm run cutouts`), free and on-device, as for the first two portraits
- Cutouts hosted on the existing Cloudinary account under `stereotype/`; profiles store only the keys
- `src/lib/images/unsplash.js` goes away once nothing uses it

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-view`

## Impact
Must run on the owner's Mac. The two finished portraits stay as they are; their originals, cutouts and
the flower backdrop tool are in `playground/` on that Mac, which is not in the repo.
Decided: the 40 stand on the plain backdrop for now. The flower backdrop is only being tried on the two
finished portraits, and is not settled.
