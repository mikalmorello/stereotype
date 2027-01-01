import Page from '../components/Page.jsx'

// The shared form (public/contact-form.js). Messages go to the owner's inbox through Formspree.
export default function Contact() {
  return (
    <Page title="Contact">
      <p>To have a profile removed, or for anything else, send a message. The link to the profile is enough.</p>
      <contact-form site="Stereotype" form-id="mnpvrwvl"></contact-form>
    </Page>
  )
}
