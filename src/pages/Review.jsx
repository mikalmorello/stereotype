import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import Loading from '../components/Loading.jsx'
import NotFound from './NotFound.jsx'
import { watchUser } from '../lib/account.js'
import { backdropStyle } from '../lib/backdrops.js'
import { approve, hide, isAdmin, readPeople, removePerson } from '../lib/review.js'

const groups = [['waiting', 'Waiting'], ['approved', 'Approved'], ['hidden', 'Hidden']]

function usePicture(bytes) {
  const [url, setUrl] = useState(null)
  useEffect(() => {
    if (!bytes) return setUrl(null)
    const next = URL.createObjectURL(new Blob([bytes]))
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [bytes])
  return url
}

// The person without their background, made here so it can be seen before it is approved.
function useCutout({ image, state }) {
  const [cutout, setCutout] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!image || state === 'approved') return
    let current = true
    import('../lib/cutout.js').then(({ cutOut }) => cutOut(image)).then(
      (made) => { if (current) setCutout(made) },
      (error) => { console.warn('No cutout.', error); if (current) setFailed(true) },
    )
    return () => { current = false }
  }, [image, state])
  return { cutout, failed }
}

function Person({ person, busy, onApprove, onHide, onDelete }) {
  const url = usePicture(person.image)
  const { cutout, failed } = useCutout(person)
  const onWall = usePicture(cutout)

  const { bio, playlist } = person.seen
  return (
    <li>
      {url ? <img src={url} alt={`Photo sent with “${bio}”`} /> : <p className="none">No photo</p>}
      {url && person.state !== 'approved' && (onWall
        ? <img className="on-wall" style={backdropStyle(person.backdrop)} src={onWall} alt="The same photo with the background cut out" />
        : <p className="none">{failed ? 'Could not cut out' : 'Cutting out…'}</p>)}
      <div>
        <p className="bio">{bio}</p>
        <p><a href={playlist} target="_blank" rel="noopener noreferrer">Open playlist</a></p>
        <div className="choices">
          {person.state !== 'approved' && <button className="pill solid" disabled={busy || !cutout} onClick={() => onApprove(cutout)}>Approve</button>}
          {person.state !== 'hidden' && <button className="pill" disabled={busy} onClick={onHide}>Hide</button>}
          <button className="quiet" disabled={busy} onClick={onDelete}>Delete</button>
        </div>
      </div>
    </li>
  )
}

function People() {
  const [people, setPeople] = useState(null)
  const [next, setNext] = useState(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const [leaving, setLeaving] = useState(null)
  const confirm = useRef(null)

  const run = async (task, done = '') => {
    setBusy(true)
    setNote('')
    try {
      await task()
      setNote(done)
      // The button just used may be gone, so the keyboard is put back at the page.
      if (done) document.querySelector('main')?.focus({ preventScroll: true })
    } catch (error) {
      setNote(error.plain ? error.message : 'That didn’t work. Please try again.')
    }
    setBusy(false)
  }
  const decide = (person, to, task) => run(async () => {
    await task()
    setPeople((now) => now.map((p) => (p.uid === person.uid ? { ...p, state: to } : p)))
  }, to === 'approved' ? 'Approved.' : 'Hidden.')
  const load = (after) => run(async () => {
    const found = await readPeople(after)
    setPeople((now) => [...(after ? now : []), ...found.people])
    setNext(found.next)
  })
  useEffect(() => { load() }, [])

  return (
    <>
      <p className="notice" role="status">{note}</p>
      {!people && !note && <p>Loading…</p>}
      {people?.length === 0 && <p>No accounts yet.</p>}
      {people && groups.map(([state, title]) => {
        const here = people.filter((p) => p.state === state)
        return here.length > 0 && (
          <section key={state} className="review" aria-labelledby={`review-${state}`}>
            <h2 id={`review-${state}`}>{title} ({here.length})</h2>
            <ul role="list">
              {here.map((person) => (
                <Person
                  key={person.uid}
                  person={person}
                  busy={busy}
                  onApprove={(cutout) => decide(person, 'approved', () => approve(person, cutout))}
                  onHide={() => decide(person, 'hidden', () => hide(person))}
                  onDelete={() => { setLeaving(person); confirm.current.showModal() }}
                />
              ))}
            </ul>
          </section>
        )
      })}
      {next && <button className="pill" disabled={busy} onClick={() => load(next)}>{busy ? 'Loading…' : 'Load more'}</button>}
      <dialog ref={confirm} className="confirm" aria-labelledby="remove-title">
        <h2 id="remove-title">Delete this account?</h2>
        <p>“{leaving?.seen.bio}” Their photo, playlist and bio are removed. This can’t be undone. Hide keeps them.</p>
        <button className="pill solid" onClick={() => {
          confirm.current.close()
          run(async () => {
            await removePerson(leaving)
            setPeople((now) => now.filter((p) => p.uid !== leaving.uid))
          }, 'Deleted.')
        }}>Delete account</button>
        <button className="pill" onClick={() => confirm.current.close()}>Keep it</button>
      </dialog>
    </>
  )
}

// Hiding this page is a courtesy: the database refuses anyone who is not an admin.
export default function Review() {
  const [who, setWho] = useState('checking')
  useEffect(() => watchUser((user) => {
    if (!user) return setWho('nobody')
    isAdmin(user).then((yes) => setWho(yes ? 'admin' : 'visitor'), () => setWho('visitor'))
  }), [])

  if (who === 'checking') return <Loading />
  if (who === 'visitor') return <NotFound />
  return (
    <Page title="Review accounts">
      {who === 'admin' ? <People /> : <Link className="pill solid" to="/account">Sign in</Link>}
    </Page>
  )
}
