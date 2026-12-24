import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { BETA, CONTACT_URL, DESIGNER, DONATE_URL } from '../lib/site.js'

export default function About() {
  const { hash, key } = useLocation()
  useEffect(() => {
    if (hash === '#contact') document.getElementById('contact')?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash, key])

  return (
    <Page title="About">
      <p>Stereotype is a way to find new music through people. Pick someone by their look, then hear the playlist that represents them.</p>

      <h2>Made by humans, for humans</h2>
      <p>We want real people, real photos and playlists someone actually put together. AI-generated profiles, pictures and playlists aren’t welcome, and we do our best to keep them out.</p>
      {BETA && <p>The site is still in beta, so most people here are test profiles, with stock photos and made-up bios and music. Each one is labeled.</p>}

      <h2>Your data</h2>
      <p>We don’t sell it, and we only use it to run the site. <Link to="/rights" viewTransition>Usage rights and privacy</Link></p>

      <h2>Who made it</h2>
      <p>Designed by <a href={DESIGNER.url}>{DESIGNER.name}</a>. The code was generated with an AI coding platform.</p>

      <h2 id="contact">Contact</h2>
      <p>To have a profile removed, or for anything else, <a href={CONTACT_URL}>send a message through GitHub</a>. Messages there are public and need a GitHub account, so please leave out private details. The link to the profile is enough.</p>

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
