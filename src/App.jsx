import Layout from './components/Layout.jsx'
import Wall from './pages/Wall.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'

// Declared on the router itself: nested <Routes> silently drop page transitions.
export const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Wall /> },
      { path: '/favorites', element: <Wall key="saved" savedOnly /> },
      { path: '/p/:slug', element: <Profile /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
