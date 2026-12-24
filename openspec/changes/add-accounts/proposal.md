## Why
People should be able to make, change and remove their own profile.

## What Changes
- `/account`: sign in with Google, give a SoundCloud playlist and a short bio, edit them, sign out, delete the account
- Stored privately. Nothing from an account appears on the wall
- Linked from the menu as "Sign in", or "Account" once signed in
- Browsing never needs sign-in

## Not in this slice
Photo upload, approval, the admin view, showing account profiles, keeping saved people in the account.

## Capabilities
### New Capabilities
- `accounts`

## Impact
Adds the Firebase SDK, loaded only on `/account`. New database rules for `accounts`.
