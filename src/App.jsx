import Layout from './components/Layout.jsx'
import Wall from './pages/Wall.jsx'
import Profile from './pages/Profile.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Rights from './pages/Rights.jsx'
import NotFound from './pages/NotFound.jsx'
import Loading from './components/Loading.jsx'

// Declared on the router itself: nested <Routes> silently drop page transitions.
export const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Wall /> },
      { path: '/favorites', element: <Wall key="saved" savedOnly /> },
      { path: '/p/:slug', element: <Profile /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/rights', element: <Rights /> },
      // Loaded only when opened, so browsing carries no sign-in code.
      { path: '/account', lazy: () => import('./pages/Account.jsx').then((m) => ({ Component: m.default })), HydrateFallback: Loading },
      { path: '/review', lazy: () => import('./pages/Review.jsx').then((m) => ({ Component: m.default })), HydrateFallback: Loading },
      { path: '*', element: <NotFound /> },
    ],
  },
]
