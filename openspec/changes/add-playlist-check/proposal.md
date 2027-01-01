**Phase two** (owner, 2026-12-31). Not to be built before then.

## Why
A playlist that is deleted or made private leaves a profile with a player that does not work.

## What Changes (proposed, not built)
- A scheduled GitHub Action (free on a public repository) asks SoundCloud or Spotify whether each published link still resolves
- After several failed checks in a row, the profile is marked hidden; it returns when the link works again
- Nothing is ever deleted. An error or timeout from the service counts as unknown, not broken

## Open questions for the owner, to ask in phase two
1. How often: daily (suggested) or weekly?
2. How many failures before hiding: 3 in a row (suggested)?
3. Tell the person? Suggested: not yet; show a note on their account page once accounts are live

## Needs
- A key that lets the Action change the database, stored as a GitHub Actions secret (the owner creates it)
- To check first: that Spotify's and SoundCloud's link lookups answer differently for private or deleted playlists

## Capabilities
### New Capabilities
- `playlist-check`

### Modified Capabilities

## Impact
A workflow and a script; profiles gain a hidden marker.
