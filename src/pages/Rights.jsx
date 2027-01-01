import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { BETA, DESIGNER, DONATE_URL, PHOTO_UPLOAD } from '../lib/site.js'

export default function Rights() {
  return (
    <Page title="Usage rights and privacy">
      <p>Last updated December 31, 2026. By using Stereotype, you agree to this page.</p>

      <h2>Who owns what</h2>
      <p>© 2026 {DESIGNER.name}. The design, the code and the collection of profiles as a whole are protected by copyright. Photos, bios and playlists belong to the people who shared them{BETA && ', stock photos to their photographers'}, and music to its owners. All rights reserved.</p>

      <h2>What you can do</h2>
      <p>Browse, listen, and share links. Search engines and AI assistants may read the site to describe it and point people here.</p>

      <h2>What you can’t do</h2>
      <p>Without written permission, you may not, by hand or with any tool:</p>
      <ul className="points">
        <li>Collect, copy or store profiles in bulk, including photos, bios, playlists and who likes whom</li>
        <li>Put any of it in a database or dataset, or sell or republish it</li>
        <li>Use any of it to train, fine-tune or test AI</li>
        <li>Run face recognition on the photos, or try to work out who someone is</li>
        <li>Get around limits or blocks meant to prevent any of this</li>
      </ul>
      <p>All rights to text and data mining are reserved, including under Article 4 of EU Directive 2019/790.</p>

      <h2>Privacy</h2>
      <p>We don’t sell personal data, show ads, or use your data for anything but running the site.{DONATE_URL && ' Donations go through a separate company, under its own terms.'}</p>
      <p>Who you save and your animation setting stay in your browser. We use Google Analytics to count visits, and it sets cookies. Signing in keeps you signed in using your browser’s storage.</p>
      <p>Other companies help run the site and receive basic details, such as your IP address, when you visit: GitHub (hosting), Google (the database and lettering), Cloudinary (photos){BETA && ', Unsplash (stock photos)'}, Spotify (music) and SoundCloud (music, and checking playlist links). Spotify’s player may set its own cookies, under <a href="https://www.spotify.com/legal/privacy-policy/">its privacy policy</a>.</p>

      <p>Accounts are being tried out. If you sign in with Google, Google’s sign-in service keeps your name, email address and Google picture, and we keep the playlist link{PHOTO_UPLOAD && ', photo'} and bio you enter. Once we approve your account, everyone can see your playlist, bio and photo on the site, with the photo’s background removed. Your name and email address are never shown. Delete your account on the <Link to="/account" viewTransition>account page</Link> to remove all of it.</p>

      <h2>Taking a profile down</h2>
      <p>If a profile is yours and you want it gone, <Link to="/contact" viewTransition>get in touch</Link> and we’ll remove it.</p>
    </Page>
  )
}
