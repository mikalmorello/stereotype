# Plans

Bigger ideas, with what each needs and what could go wrong. Limits were checked on 2026-12-24 against the linked pages unless marked **unverified**. Check again before starting: these change.

## Lock down the profile data
**Idea:** make it hard to take everyone's photos, bios and playlists in one go.

**Now:** profiles are in Firebase (Firestore). Visitors can read only published people and change nothing; names are closed. But one request can still list everybody.

**Subtasks**
- [x] Stop shipping names, unpublished people and photo credits in the site's files
- [x] Write rules that refuse unlimited lists (200 at most)
- [ ] Publish those rules: `docs/imac-checklist.md`
- [x] Load people in small pages rather than all at once
- [x] Lower the rules' limit to match
- [ ] Publish that limit: `docs/imac-checklist.md`
- [ ] Turn on Firebase App Check, so only the real site can ask for data. The site must first send its token; watch the numbers before enforcing
- [ ] Move real people out of `src/data/profiles.json` before adding any: it is public, names included, and stays in the history

**Risks and limits**
- Anything a visitor can see can be copied. This slows a scraper; it cannot stop a patient one
- A server that hands out data piece by piece needs Firebase Functions, which needs the Blaze plan and a card. That breaks our no-card rule
- Enforcing App Check too early blocks the site itself
- The free plan allows 50,000 reads a day, and each visit reads everyone. At 40 people that is about 1,250 visits; at 400, about 125. Paging matters for this too

**Cost:** free on Spark. App Check's free allowance is **unverified**.
[Firestore quotas](https://firebase.google.com/docs/firestore/quotas) · [App Check](https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider) · [Functions](https://firebase.google.com/docs/functions/quotas)

## Donations
**Idea:** cover hosting with donations, no ads. A quiet message appears once someone has opened ten people (`DONATE_AFTER` in `src/lib/site.js`); "No thanks" hides it for good.

**Subtasks**
- [x] Build the message and the menu link, hidden until there is a page to link to
- [ ] Open an account: `docs/imac-checklist.md`

**Risks and limits**
- Spotify's player may not be used "for commercial purposes", and its terms do not mention donations. So this is a gray area: ask Spotify, or keep donations about hosting and never tied to playing music
- GitHub Pages may not run an online business, and its limits page does not mention donations either
- Donations may be taxable income. Ask an accountant

**Cost:** Ko-fi takes 0% of one-time tips and 5% of monthly ones on its free plan. PayPal or Stripe take about 3% + $0.30.
[Ko-fi fees](https://help.ko-fi.com/hc/en-us/articles/360002506494-Does-Ko-fi-take-a-fee) · [Spotify widget terms](https://developer.spotify.com/documentation/embeds/terms) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Private contact form
**Idea:** let anyone reach the owner, such as to remove a profile, without showing an email address. Today's link opens a public GitHub issue, which needs an account.

**Subtasks**
- [ ] Form that saves to Firestore: add only, with size limits, readable only by the owner
- [ ] Rules and tests for it
- [ ] A way to be told about new messages

**Depends on:** the database rules being published; App Check, to keep bots out.

**Risks and limits**
- Without App Check, bots can fill it and use up the 20,000 free writes a day
- Firebase cannot send an email without Functions (Blaze, a card). Without that, messages must be checked by hand
- The GitHub link breaks when the repo goes private, so this must come first

**Cost:** free on Spark.

## Accounts with Google sign-in
**Idea:** people sign in with Google to make and manage their own profile, and to keep their saved people across devices.

**Subtasks**
- [ ] Turn on Google sign-in: `docs/imac-checklist.md`
- [ ] Sign in, sign out, and delete my account
- [ ] Move saved people from the browser to the account
- [ ] Create and edit a profile: photo, description, bio, playlist. New and edited ones wait for approval
- [ ] Rules and tests: people can change only their own profile, and never their own role or approval
- [ ] Say on `/rights` that Google handles sign-in, and what is stored

**Depends on:** the database rules being published.

**Risks and limits**
- Google accounts slow spam but do not end it. Approval by hand is the real gate
- Google learns that someone signed in here. That fits "we don't sell your data", but must be disclosed
- People must be able to see and delete what is stored, and a minimum age is needed
- Photo uploads straight to Cloudinary can be abused; a safely signed upload needs a small server step

**Cost:** free on Spark, up to 50,000 people a month.
[Pricing](https://firebase.google.com/pricing) · [Google sign-in](https://firebase.google.com/docs/auth/web/google-signin)

## Admin account
**Idea:** the owner signs in and sees the site exactly as everyone does, plus one small button on each person. It opens an overlay with private details and the buttons to hide, show or delete. Hidden people stay in the database but cannot be found or opened.

**Subtasks**
- [ ] A script, run on the iMac, that makes one account an admin
- [ ] The admin-only button and its overlay, in the style of the menu
- [ ] Details in the overlay: when they joined, last change, status, name and sign-in email
- [ ] Hide and show. The `published` setting already does this in the database; it needs the button and the rule
- [ ] Delete, with a clear confirmation
- [ ] A way to reach hidden people and those waiting for approval, since they are not on the wall
- [ ] Rules and tests: only an admin can see the details or do any of this

**Depends on:** accounts.

**Risks and limits**
- Hiding a button is not protection. The database rules must check for the admin
- Rules cannot hide one field of a profile, so private details must be stored apart from it, as names already are
- Deleting is permanent, so hiding should be the first choice
- From the site, delete can remove the profile, but not the sign-in account or the photo. Those need the Firebase and Cloudinary consoles, or a server step
- A hidden person's photo still opens for anyone who kept its address
- The admin's Google account becomes the key to everything: use two-step verification

**Cost:** free on Spark.

## Checks for inappropriate content
**Idea:** stop bad photos, bios and descriptions before anyone sees them.

**Subtasks**
- [ ] Nothing shows until an admin approves it, edits included
- [ ] Instant checks while typing: length, links, contact details, a blocked-words list
- [ ] Check that the photo is a photo, of a usable size, with the whole head in frame

**Depends on:** accounts and the admin account.

**Risks and limits**
- Word lists miss things and block innocent words; they help the admin, not replace them
- Checks in the browser can be skipped, so the rules must repeat what they can
- Playlists can change after approval, and so can their titles and covers on Spotify

**Cost:** free.

## Spotify login (not now)
**Decided 2026-12-24:** Google sign-in instead. Kept here in case that changes.

**Subtasks**
- [ ] Register a business
- [ ] Apply for Spotify's Business tier

**Risks and limits**
- **Blocker:** without Business access, only the owner and five named people can sign in. Business needs a registered business, verification and approval
- Spotify accounts are free to make, so this slows bots rather than stopping them. Approval by hand and App Check do more
- Firebase has no built-in Spotify sign-in. Connecting them needs a server step: Functions (Blaze, a card) or another service
- New Spotify terms start January 7, 2027. Commercial use of apps that stream is not allowed, and a person's data must be deleted within five days of disconnecting

**Cost:** the app owner needs Spotify Premium. Business pricing is **unverified**.
[Access tiers](https://developer.spotify.com/documentation/web-api/concepts/access-tiers) · [December 2026 changes](https://developer.spotify.com/blog/2026-12-08-updates-to-spotify-for-developers) · [Policy](https://developer.spotify.com/personal/documentation/policy.md)

# Phase two

## Own domain and hosting
**Subtasks**
- [ ] Choose and buy a domain: `docs/domains.md`
- [ ] Choose a host. GitHub Pages, Firebase Hosting and Cloudflare Pages all have free plans
- [ ] Point the domain, and check that old links still work

**Risks and limits**
- `public/robots.txt` only counts at the root of a domain, so crawlers ignore it until this is done
- Firebase Hosting's free plan switches the site off for the month past 10 GB. GitHub Pages has a soft limit of 100 GB

**Cost:** about $10–11 a year for a `.com` (**unverified**). Needs approval.
[Firebase Hosting](https://firebase.google.com/docs/hosting/usage-quotas-pricing) · [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)

## Private repo
**Subtasks**
- [ ] Private contact form live
- [ ] Hosting that works from a private repo
- [ ] Switch the repo to private

**Depends on:** hosting, or GitHub Pro.

**Risks and limits**
- GitHub Pages needs a paid plan for a private repo; the site goes offline without one
- Copies already made stay out there, and the site's own code is always visible in the browser

**Cost:** free with a host that allows it, or the price of GitHub Pro (**unverified**).

## Cloudflare
**Idea:** block known AI crawlers and slow down bots.

**Subtasks**
- [ ] Move the domain's DNS to Cloudflare
- [ ] Block AI training, allow AI search and assistants
- [ ] Turn on Bot Fight Mode; use the one rate limit

**Depends on:** an own domain. It cannot protect a `github.io` address.

**Risks and limits**
- It catches crawlers it recognizes and simple bots, not a careful scraper
- The free plan has one rate-limit rule, counted over 10 seconds
- It protects the site, **not** the database or photos: those come straight from Firebase and Cloudinary
- Bot checks can now and then stop real visitors

**Cost:** free plan covers all of the above.
[Free bot tools](https://developers.cloudflare.com/bots/plans/free) · [AI options](https://developers.cloudflare.com/changelog/post/2026-07-01-ai-traffic-options/) · [Rate limits](https://developers.cloudflare.com/waf/rate-limiting-rules/)

## AI-drafted photo descriptions
**Idea:** when someone uploads a photo, AI suggests the description that screen readers use, and they edit it before saving.

**Subtasks**
- [ ] Choose a service that does not keep or learn from the photos
- [ ] Always editable, never saved without the person's say-so, and checked like other text
- [ ] Say on the site that descriptions may be drafted by AI

**Depends on:** accounts, photo upload.

**Risks and limits**
- Google's free Gemini service may learn from what it is sent, lets people review it, and says not to send personal information. That rules it out for faces; the paid one does not learn from it
- Google also bars it from apps likely to be used by under-18s
- AI can guess wrong or offensively about race, gender or age. Ask it for clothes, hair and pose only
- It sits awkwardly with "made by humans", so say plainly that it only helps with accessibility

**Cost:** a paid service, so a card. Needs approval. A free start: a short guide and an example beside the box.
[Gemini terms](https://ai.google.dev/gemini-api/terms)

## Leave beta
**Idea:** set `BETA` to `false` in `src/lib/site.js`. The tag and every test person go.

**Subtasks**
- [ ] Enough real people, each with permission on record. Today it would leave one: the dog
- [ ] Database locked down, contact form live
- [ ] Unpublish test users in the database too; the switch only hides them on the site
- [ ] A lawyer's look at `/rights`

**Risks and limits**
- Real people's faces bring real duties: consent, removal on request, and a minimum age
- The public promises on `/about` and `/rights` must stay true as services change

# Phase three
Kept out on purpose, so the first version stays simple.
- [ ] "Report this profile" link
- [ ] Log of who hid or deleted whom, and why
- [ ] A 30-day bin for deleted people
- [ ] Automatic photo screening. It sends photos to another company, so it must be disclosed; cost **unverified**
