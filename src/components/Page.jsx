import { useLayoutEffect } from 'react'
import Brand from './Brand.jsx'
import Menu from './Menu.jsx'
import SavedLink from './SavedLink.jsx'
import { useFavorites } from '../lib/favorites.js'
import { getProfile, useProfiles } from '../lib/profiles.js'
import { useTitle } from '../lib/title.js'

// The frame for pages that are mostly words.
export default function Page({ title, children }) {
  useTitle(title)
  const favorites = useFavorites()
  useProfiles()
  const saved = favorites.map(getProfile).filter(Boolean).length
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <main tabIndex={-1}>
      <header className="band masthead">
        <Brand />
        <SavedLink n={saved} />
        <Menu />
      </header>
      <article className="band words">
        <h1>{title}</h1>
        {children}
      </article>
    </main>
  )
}
