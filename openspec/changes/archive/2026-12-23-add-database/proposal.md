## Why
Accounts, submissions and approvals need a database; the JSON file cannot hold them.

## What Changes
- Firestore (project `stereotype-c5a73`, free Spark plan, no card) holds the profiles
- Visitors can read published profiles and write nothing; names are stored apart and stay private
- `src/lib/profiles.js` reads from Firestore, with the JSON file as a fallback

Chosen over Supabase, whose free projects pause after a week without activity.

## Capabilities
### New Capabilities

### Modified Capabilities
- `profile-data`

## Impact
The free plan allows 50,000 document reads a day. One read per person per visit is about 1,190
visits a day at 42 people, so the wall should read one combined document if traffic grows.
Sign-in and submissions are separate later changes.
