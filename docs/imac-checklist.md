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

## Google sign-in (Firebase console, project `stereotype-c5a73`)
- [x] Security > Authentication > Sign-in method: turn on Google, and save
- [x] Authentication > Settings > Authorized domains: add `mikalmorello.github.io`
- [x] Web app registered (`Stereotype`). Claude can fetch its config with `firebase-tools apps:sdkconfig`; it is not secret
- [ ] Turn on two-step verification for the Google account that will be admin

## Accessibility
- [ ] Try the site with VoiceOver, on the iPhone or the Mac (Command-F5)

## Donations
- [ ] Decide on Ko-fi (or another), and open the account. It needs your own PayPal or Stripe
- [ ] Give Claude the page link. It goes in `DONATE_URL` in `src/lib/site.js`, and the button and message appear

## Accounts to check
- [x] GitHub plan is Free (checked 2026-12-24), so the repo must stay public for the site to publish
- [ ] GitHub: email is on for watched repos, but this repo is not watched. Watch it to hear about new issues from the Contact link
