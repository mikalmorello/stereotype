import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './App.jsx'
import Loading from './components/Loading.jsx'
import { loadProfiles } from './lib/profiles.js'
import { savedSlugs } from './lib/favorites.js'
import { tidyPath } from './lib/url.js'
import './index.scss'

// Fix up the address before the router reads it.
const { pathname, search, hash } = window.location
const tidy = tidyPath(pathname, import.meta.env.BASE_URL)
if (tidy !== pathname) window.history.replaceState(window.history.state, '', tidy + search + hash)

// A data router, which page transitions need.
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<Loading />)

// The person in the address and anyone saved may be beyond the first batch.
const viewed = window.location.pathname.match(/\/p\/([^/]+)\/?$/)?.[1]

loadProfiles([...(viewed ? [viewed] : []), ...savedSlugs()]).then(() => {
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  )
})
