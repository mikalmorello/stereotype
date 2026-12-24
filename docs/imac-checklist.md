# iMac checklist

Things that need the owner's Mac or accounts. Ask Claude to go through it with you; tick each one off as it is confirmed.

## Now
- [ ] Get the latest code: `git pull`
- [ ] Publish the corrected photo descriptions: `node scripts/push-profiles.js` (Google sign-in)

## Lock down the database (Firebase)
Do these in order. Why, and the limits: `docs/plans.md`.
- [ ] Test the new rules: `npm run test:rules`. All must pass; they could not be run in the cloud
- [ ] Sign in: `npx firebase-tools@14 login`
- [ ] Publish the rules: `npx firebase-tools@14 deploy --only firestore:rules --project stereotype-c5a73`
- [ ] Open the live site and check that everyone still loads
- [ ] In the Firebase console, confirm the plan still says Spark (free, no card)

## Google sign-in (Firebase console, project `stereotype-c5a73`)
- [ ] Security > Authentication > Sign-in method: turn on Google, and save
- [ ] Authentication > Settings > Authorized domains: add `mikalmorello.github.io`
- [ ] Project settings > Your apps: add a web app and give Claude the config it shows. It is not secret
- [ ] Turn on two-step verification for the Google account that will be admin

## Accessibility
- [ ] Try the site with VoiceOver, on the iPhone or the Mac (Command-F5)

## Donations
- [ ] Decide on Ko-fi (or another), and open the account. It needs your own PayPal or Stripe
- [ ] Give Claude the page link. It goes in `DONATE_URL` in `src/lib/site.js`, and the button and message appear

## Accounts to check
- [ ] GitHub: is this account on Pro? If so, a private repo can still publish the site
- [ ] GitHub: are you notified by email about new issues? The Contact link creates one
