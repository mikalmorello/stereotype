import { Routes, Route } from 'react-router-dom'
import Wall from './pages/Wall.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Wall />} />
      <Route path="/favorites" element={<Wall key="saved" savedOnly />} />
      <Route path="/p/:slug" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
