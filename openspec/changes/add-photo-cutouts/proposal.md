## Why
Photos need one consistent look: the person cut out, on the site's own backdrop.

## What Changes
- Backgrounds removed from the 40 test photos with `scripts/cut-out.py`, which is free and runs locally
- Cutouts hosted on the existing Cloudinary account under `stereotype/`; profiles store only the keys
- `src/lib/images/unsplash.js` goes away once nothing uses it

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-view`

## Impact
The two portraits that already have a drawn backdrop need their originals: cutting out the finished
picture leaves bits of the pattern behind.
