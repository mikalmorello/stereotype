import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { BETA, DESIGNER, DONATE_URL } from '../lib/site.js'

export default function About() {
  return (
    <Page title="About">
      <p>Stereotype is a way to find new music through people. Pick someone by their look, then hear the playlist that represents them.</p>

      <h2>Made by humans, for humans</h2>
      <p>We want real people, real photos and playlists someone actually put together. AI-generated profiles, pictures and playlists aren’t welcome, and we do our best to keep them out. Choose a picture of yourself that goes with your playlist.</p>
      {BETA && <p>The site is still in beta, so most people here are test profiles, with stock photos and made-up bios and music. Each one is labeled.</p>}

      <h2>Your data</h2>
      <p>We don’t sell it, and we only use it to run the site. <Link to="/rights" viewTransition>Usage rights and privacy</Link></p>

      <h2>Who made it</h2>
      <p>Designed by hand by <a href={DESIGNER.url}>{DESIGNER.name}</a>, and built with AI-assisted coding.</p>

      {DONATE_URL && (
        <>
          <h2>Support the site</h2>
          <p>Donations help cover basic hosting costs.</p>
          <p><a className="pill" href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a></p>
        </>
      )}
    </Page>
  )
}
