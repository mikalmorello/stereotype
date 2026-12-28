## Why
Every visit read every profile, which uses up the free daily reads as people join.

## What Changes
- People are read in batches of 24, starting somewhere different each visit

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-data`

## Impact
`src/lib/profiles.js`. It does not stop copying: the rules still allow 200 at once, and the built-in fallback ships everyone.
