import { useEffect } from 'react'
import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import MusicPlayer from './components/MusicPlayer'
import OpeningPage from './pages/OpeningPage'
import EnvelopePage from './pages/EnvelopePage'
import LetterPage from './pages/LetterPage'
import ScrapbookPage from './pages/ScrapbookPage'
import VideosPage from './pages/VideosPage'
import NewYearCountdownPage from './pages/NewYearCountdownPage'
import NewYearPage from './pages/NewYearPage'
import QuestionnairePage from './pages/QuestionnairePage'
import FinalPage from './pages/FinalPage'
import ClosingPage from './pages/ClosingPage'

const NAV = [
  { to: '/letter', label: 'Letter' },
  { to: '/scrapbook', label: 'Memories' },
  { to: '/videos', label: 'Videos' },
  { to: '/new-year-countdown', label: 'Countdown' },
  { to: '/new-year', label: 'New Year' },
  { to: '/questions', label: 'Questions' },
  { to: '/final', label: 'Ek question' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function SiteNav() {
  return (
    <nav className="topnav" aria-label="Journey pages">
      <NavLink className="topnav-brand" to="/">For Suravi ♥</NavLink>
      <div className="topnav-links">
        {NAV.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
      </div>
    </nav>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const opening = pathname === '/'
  return (
    <div className="app">
      <ScrollToTop />
      <MusicPlayer />
      {!opening && <SiteNav />}
      <Routes>
        <Route path="/" element={<OpeningPage />} />
        <Route path="/opening" element={<Navigate to="/" replace />} />
        <Route path="/envelope" element={<EnvelopePage />} />
        <Route path="/letter" element={<LetterPage />} />
        <Route path="/scrapbook" element={<ScrapbookPage />} />
        <Route path="/videos" element={<VideosPage />} />
        <Route path="/new-year-countdown" element={<NewYearCountdownPage />} />
        <Route path="/new-year" element={<NewYearPage />} />
        <Route path="/questions" element={<QuestionnairePage />} />
        <Route path="/final" element={<FinalPage />} />
        <Route path="/closing" element={<ClosingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
