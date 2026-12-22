# Stereotype

Project context and phase plan: `openspec/config.yaml`. Overview doc: https://claude.ai/artifact/BaiK22NDpfo4Fk9VRji1Ay
OpenSpec is the source of truth for behavior.

## Working rules
- Features and real decisions start as an OpenSpec change and are archived once built. Adding a person, copy fixes and small styling tweaks need none.
- Ship through pull requests that pass the build check; tiny fixes like typos can go straight to main.
- Keep explanations short.
- No hard-coded GitHub paths; the base path comes from `BASE_PATH`.
- Do not change the Magical Minis project (`magicalminishop`) unless asked. Copying from it is fine.

## Commands
`npm run dev`, `npm run build`, `npm run preview`
