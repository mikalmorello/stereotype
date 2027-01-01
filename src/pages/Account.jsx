import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { deleteAccount, leave, readAccount, readPhoto, saveAccount, savePlaylist, signIn, watchUser } from '../lib/account.js'
import { isAdmin } from '../lib/review.js'
import { checkPlaylist, tidyLink } from '../lib/playlist.js'
import { rememberSignIn, wasSignedIn } from '../lib/signedIn.js'
import { shrinkPhoto } from '../lib/photo.js'
import { BETA, PHOTO_UPLOAD } from '../lib/site.js'

const BIO = 100
// Closing the sign-in window is a choice, not a fault.
const quiet = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request']

// The picture that goes with the playlist. A new choice is shrunk at once and sent on save.
function Photo({ shown, onChoose }) {
  const [url, setUrl] = useState(null)
  const [wrong, setWrong] = useState('')

  useEffect(() => {
    if (!shown) return setUrl(null)
    const next = URL.createObjectURL(new Blob([shown], { type: 'image/jpeg' }))
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [shown])

  return (
    <div>
      <label htmlFor="photo">Your photo</label>
      {url && <img className="preview" src={url} alt="Your chosen photo" />}
      <input
        id="photo"
        type="file"
        accept="image/*"
        aria-describedby="photo-status"
        onChange={(e) => {
          const file = e.target.files[0]
          if (!file) return
          setWrong('')
          shrinkPhoto(file).then(onChoose, () => setWrong('That file could not be used. Try a JPEG or PNG photo.'))
        }}
      />
      <p id="photo-status" className={wrong ? 'status wrong' : 'status'} aria-live="polite">
        {wrong || 'A picture of you that goes with your playlist, with your whole head in frame.'}
      </p>
    </div>
  )
}

function Form({ user, account, onSaved, run, busy }) {
  const [text, setText] = useState(account?.playlist ?? '')
  const [bio, setBio] = useState(account?.bio ?? '')
  const [help, setHelp] = useState(false)
  const [checked, setChecked] = useState({})
  // The photo already saved, or a new choice.
  const [image, setImage] = useState(null)
  useEffect(() => {
    if (PHOTO_UPLOAD && account) readPhoto(user).then((saved) => setImage((now) => now ?? saved), () => {})
  }, [user, account])
  const link = tidyLink(text)
  const result = checked.link === link ? checked : {}

  // Waits for a pause in typing before asking SoundCloud.
  useEffect(() => {
    if (!link) return
    const stop = new AbortController()
    const wait = setTimeout(() => {
      checkPlaylist(link, stop.signal).then((found) => setChecked({ link, ...found }), () => {})
    }, 500)
    return () => { clearTimeout(wait); stop.abort() }
  }, [link])

  // A new account needs a photo. One made before photos can still be edited without.
  const ready = result.title !== undefined && bio.trim() !== '' && (!PHOTO_UPLOAD || Boolean(image || account))

  return (
    <form
      className="account"
      onSubmit={(e) => {
        e.preventDefault()
        if (!ready) return
        const next = { playlist: link, bio: bio.trim() }
        run(async () => {
          if (image) await savePlaylist(user, link, image)
          await saveAccount(user, next)
          onSaved(next)
        })
      }}
    >
      {PHOTO_UPLOAD && <Photo shown={image} onChoose={setImage} />}
      <div>
        <div className="label">
          <label htmlFor="playlist">SoundCloud playlist link</label>
          <button type="button" className="help" aria-expanded={help} aria-controls="playlist-help" aria-label="How to find the link" onClick={() => setHelp(!help)}>?</button>
        </div>
        {help && <p id="playlist-help" className="tip">On SoundCloud, open your playlist, tap Share, then Copy link. It must be a public playlist, not a single song.</p>}
        <input id="playlist" inputMode="url" autoCapitalize="none" spellCheck="false" placeholder="Paste your playlist link" value={text} onChange={(e) => setText(e.target.value)} aria-invalid={Boolean(result.error)} aria-describedby="playlist-status" />
        <p id="playlist-status" className={result.error ? 'status wrong' : 'status'} aria-live="polite">
          {result.error ?? (result.title !== undefined ? `Playlist found: ${result.title}` : link ? 'Checking…' : 'soundcloud.com/your-name/sets/playlist-name')}
        </p>
      </div>
      <div>
        <label htmlFor="bio">Your bio</label>
        <textarea id="bio" rows="2" maxLength={BIO} placeholder="One line about you" value={bio} onChange={(e) => setBio(e.target.value)} />
        <p className="status">{bio.length} / {BIO}</p>
      </div>
      <button className="pill solid" disabled={!ready || busy}>{account ? 'Save changes' : 'Create account'}</button>
    </form>
  )
}

export default function Account() {
  const [user, setUser] = useState(undefined)
  const [account, setAccount] = useState(undefined)
  const [admin, setAdmin] = useState(false)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const confirm = useRef(null)
  const heading = () => document.querySelector('main')?.focus({ preventScroll: true })

  useEffect(() => watchUser((next) => { rememberSignIn(Boolean(next)); setAccount(undefined); setUser(next) }), [])
  useEffect(() => {
    if (!user) return
    readAccount(user).then(setAccount, () => setNote('Your account could not be loaded. Reload to try again.'))
  }, [user])

  useEffect(() => {
    setAdmin(false)
    if (user) isAdmin(user).then(setAdmin, () => {})
  }, [user])

  const run = async (task, done = '') => {
    setBusy(true)
    setNote('')
    try {
      await task()
      setNote(done)
      // The button just used may be gone, so the keyboard is put back at the page.
      if (task !== signIn) heading()
    } catch (error) {
      if (!quiet.includes(error.code)) setNote('That didn’t work. Please try again.')
    }
    setBusy(false)
  }

  return (
    <Page title={(user === undefined ? wasSignedIn() : user) ? 'Account' : 'Sign in'}>
      <p className="notice" role="status">{note}</p>
      {user === null && (
        <>
          <p>To sign in or create an account, you need an existing Google account. The first time, you’ll add {PHOTO_UPLOAD ? 'a photo, ' : ''}a playlist and a short bio to finish.</p>
          {BETA && <p>We’re in beta: accounts are reviewed before going live.{PHOTO_UPLOAD ? '' : ' Photos come later.'}</p>}
          <button className="pill solid" disabled={busy} onClick={() => run(signIn)}>Sign in with Google</button>
        </>
      )}
      {user && (
        <>
          {account === undefined
            ? !note && <p>Loading your account…</p>
            : (
              <>
                <p>{account ? (BETA ? 'Saved privately. We’re in beta, so it’s reviewed before going live.' : 'Saved.') : `You’re signed in. ${PHOTO_UPLOAD ? 'All three' : 'Both'} are needed to create your account.`}</p>
                <Form key={user.uid} user={user} account={account} busy={busy} run={(task) => run(task, 'Saved.')} onSaved={setAccount} />
              </>
            )}
          {admin && <p><Link to="/review">Review accounts</Link></p>}
          {/* Always here while signed in, whether or not anything has been saved. */}
          <div className="leaving">
            <button className="pill" disabled={busy} onClick={() => run(leave)}>Sign out</button>
            <button className="quiet" disabled={busy} onClick={() => confirm.current.showModal()}>Delete account</button>
          </div>
          <dialog ref={confirm} className="confirm" aria-labelledby="confirm-title">
            <h2 id="confirm-title">Delete your account?</h2>
            <p>Your sign-in details and anything you saved here are removed, and you are signed out. This can’t be undone. You can sign in again later.</p>
            <button className="pill solid" onClick={() => { confirm.current.close(); run(() => deleteAccount(user), 'Your account was deleted.') }}>Delete account</button>
            <button className="pill" onClick={() => confirm.current.close()}>Keep it</button>
          </dialog>
        </>
      )}
    </Page>
  )
}
