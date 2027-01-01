# iMac checklist

Things that need the owner's Mac or accounts. Ask Claude to go through it with you; tick each one off as it is confirmed.

## Now
- [x] Get the latest code: `git pull`
- [x] Publish the corrected photo descriptions: `node scripts/push-profiles.js` (Google sign-in)

## Lock down the database (Firebase)
Do these in order. Why, and the limits: `docs/plans.md`.
- [x] Test the new rules: `npm run test:rules`. All must pass; they could not be run in the cloud
- [x] Sign in: `npx firebase-tools@14 login`
- [x] Publish the rules: `npx firebase-tools@14 deploy --only firestore:rules --project stereotype-c5a73`
- [x] Open the live site and check that everyone still loads
- [x] In the Firebase console, confirm the plan still says Spark (free, no card)

## Turn on photo upload
The same step also publishes the lower read limit (24 people per request).

- [x] In the project folder: `git pull`, then `npx firebase-tools@14 deploy --only firestore:rules --project stereotype-c5a73`
- [x] Tell Claude it is published, so `PHOTO_UPLOAD` in `src/lib/site.js` can be turned on

## Turn on account review
In order, before the pull request for `/review` is merged:

- [x] On its branch, publish the rules: `npx firebase-tools@14 deploy --only firestore:rules --project stereotype-c5a73`
- [x] Sign in once at `/account` with the Google account that will be admin
- [x] Make it the admin: `node scripts/make-admin.js <its email>` (needs `gcloud auth application-default login`)
- [x] Merge, then open `/review`

## Show approved people on the wall
- [ ] On its branch, publish the rules: `npx firebase-tools@14 deploy --only firestore:rules --project stereotype-c5a73`
- [ ] Merge, then approve an account at `/review` and play its playlist from the wall

## Google sign-in (Firebase console, project `stereotype-c5a73`)
- [x] Security > Authentication > Sign-in method: turn on Google, and save
- [x] Authentication > Settings > Authorized domains: add `mikalmorello.github.io`
- [x] Web app registered (`Stereotype`). Claude can fetch its config with `firebase-tools apps:sdkconfig`; it is not secret
- [x] Turn on two-step verification for the Google account that will be admin (the owner confirmed it is on, 2026-12-24)

## Accessibility
- [x] VoiceOver try: skipped by the owner, 2026-12-24

## Donations
- [x] Ko-fi account opened (ko-fi.com/mikalmorello)
- [ ] Phase two: connect PayPal or Stripe on Ko-fi, and set tips to the 0% fee option
- [ ] After payments are connected, put the page link in `DONATE_URL` in `src/lib/site.js`, and the button and message appear

## Accounts to check
- [x] GitHub plan is Free (checked 2026-12-24), so the repo must stay public for the site to publish
- [x] GitHub: watching this repo for Issues, so Contact messages reach your email
