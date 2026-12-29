// Site-wide settings. Also read by vite.config.js, so keep this file free of browser code.

// One switch for launch. On: a Beta tag shows and test profiles are included.
// Off: the tag goes, and only real people are shown or shipped.
export const BETA = true

// Photos on new accounts. Needs the playlist photo rule in firestore.rules published (done 2026-12-28).
export const PHOTO_UPLOAD = true

// Where donations go, such as 'https://ko-fi.com/...'. Empty hides every trace of donating.
export const DONATE_URL = ''
// How many people a visitor opens before the footer mentions donating.
export const DONATE_AFTER = 10

export const DESIGNER = { name: 'Mikal Morello', url: 'https://github.com/mikalmorello' }

// No email address on the site, so there is none to harvest. Public, and needs a GitHub account:
// a stopgap until the private form in docs/plans.md.
export const CONTACT_URL = 'https://github.com/mikalmorello/stereotype/issues/new?title=Message%20from%20the%20site'
