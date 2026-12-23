## Why
Test users must be told apart from real ones so they can be turned off later.

## What Changes
- Required `role` on each profile: `user`, `admin` or `test`; all current profiles are `test`
- One setting that hides every test user (on the site for now)

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-data`

## Impact
Static site only. `admin` is a label until accounts exist; it grants nothing.
