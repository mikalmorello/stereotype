import { useLayoutEffect } from 'react'
import Brand from './Brand.jsx'
import Menu from './Menu.jsx'
import { useTitle } from '../lib/title.js'

// The frame for pages that are mostly words.
export default function Page({ title, children }) {
  useTitle(title)
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <main tabIndex={-1}>
      <header className="band masthead">
        <Brand />
        <Menu />
      </header>
      <article className="band words">
        <h1>{title}</h1>
        {children}
      </article>
    </main>
  )
}
