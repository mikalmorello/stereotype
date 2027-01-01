# Stereotype

Project context and phase plan: `openspec/config.yaml`. Overview doc: https://claude.ai/artifact/BaiK22NDpfo4Fk9VRji1Ay
OpenSpec is the source of truth for behavior. Read `STATUS.md` before starting: it lists what is done, open and decided. Update it when that changes. Tools and services are in `TOOLS.md`: update it when one is added, dropped or switched.

## Working rules
- Features and real decisions start as an OpenSpec change and are archived once built. Adding a person, copy fixes and small styling tweaks need none.
- Ship through pull requests that pass the build check; tiny fixes like typos can go straight to main.
- Until the site is in production with real user data: commit, push and merge without asking, once the build check passes. After that, ask first.
- Publish a person only if their whole head, hair and hat included, is in the frame.
- A portrait must reach both sides of its box at phone, tablet and wide sizes, with no flat photo edge floating inside it.
- Keep explanations short.
- Every list needs a plan for none and for many: an empty state or a hidden section, and a cap or Load more. The wall and saved view load 24 at a time; "They like" shows 6.
- No secrets in the repository, which is public: keep tokens and private keys in GitHub Actions secrets or another store, never in code. The Firebase web settings are public by design and are not secrets; `firestore.rules` protects the data.
- Where a design or illustration is needed, draw on sound: waves, rising and falling level bars and the like. Well made and subtle, never cheesy. Simplicity first: enhancements are built into the clean UI, not added on top. The owner likes: smooth, even sine lines; rounded vertical level bars of varied height; thin line waveforms. Round ends throughout.
- Now and then, check the live site's console for errors and warnings and fix them without asking the owner. Costs still need approval.
- Anything that costs money, or could create a bill, needs the owner's explicit approval first. This overrides merging without asking.
- Stay on free plans with no card on file, so a limit stops the service and never bills. Do not upgrade Firebase to Blaze or turn on Cloud Storage (it requires Blaze). Photos go to Cloudinary.
- Before adding or changing any animation, read `docs/animation.md`.
- Assess every new or changed interaction and loading state with the others: subtle, consistent, never jarring. The list is in `openspec/changes/archive/2026-12-23-polish-interactions`.
- When something needs the owner, ask for one action at a time, say clearly that it is theirs, and confirm it is done before asking for the next.
- The live site reads profiles from the database. After changing `src/data/profiles.json`, run `node scripts/push-profiles.js` (iMac, Google sign-in) or the change will not show.
- No hard-coded GitHub paths; the base path comes from `BASE_PATH`.
- Do not change the Magical Minis project (`magicalminishop`) unless asked. Copying from it is fine.

## Commands
`npm run dev`, `npm run build`, `npm run preview`, `npm run handle` (new profile link), `npm run cutouts` (Mac only), `npm run test:rules` (needs Java)

## Shared standards and checklist
Before working here, read the private `standards` repo: `STANDARDS.md` (rules and the owner's preferences),
`PROJECTS.md` and `CHECKLIST.md`. If you cannot reach it, say so instead of guessing.
This project's own requirements are in `openspec/`. If the project departs from either, write it down here with
the reason and tell the owner.

- Before a pull request is merged or closed, write its decisions and context into `openspec/` (small fixes:
  `STATUS.md`) and open issues for what is left. The session archives when the pull request closes.

## Tasks and files
- Keep `TASKS.md` current: prioritized by phase, ticked when done.
- `design/` is not in git. Check for it before deleting, moving or re-cloning anything, and keep it.
