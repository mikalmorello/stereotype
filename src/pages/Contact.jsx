import Page from '../components/Page.jsx'
import { CONTACT_URL } from '../lib/site.js'

export default function Contact() {
  return (
    <Page title="Contact">
      <p>To have a profile removed, or for anything else, <a href={CONTACT_URL}>send a message through GitHub</a>. Messages there are public and need a GitHub account, so please leave out private details. The link to the profile is enough.</p>
    </Page>
  )
}
