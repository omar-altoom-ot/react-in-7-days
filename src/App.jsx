import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header, { Brand } from './components/Header'
import Home from './pages/Home'

const Module = lazy(() => import('./pages/Module'))
const Capstone = lazy(() => import('./pages/Resources').then(({ Capstone }) => ({ default: Capstone })))
const CheatSheet = lazy(() => import('./pages/Resources').then(({ CheatSheet }) => ({ default: CheatSheet })))

function ScrollToPage() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1))
      if (element) {
        element.scrollIntoView()
        if (element.tabIndex === -1) element.focus({ preventScroll: true })
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  const { t } = useTranslation()
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<p className="frame page-loading" role="status">{t('loadingPage')}</p>}>
          <ScrollToPage />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/module/:id/:concept?" element={<Module />} />
            <Route path="/cheat-sheet" element={<CheatSheet />} />
            <Route path="/capstone" element={<Capstone />} />
            <Route path="*" element={<div className="frame resource-page"><h1>{t('missing')}</h1><Link className="button secondary" to="/">{t('home')}</Link></div>} />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="frame footer-inner"><Brand /><span>{t('footer')}</span><Link to="/cheat-sheet">{t('cheat')}</Link></div>
      </footer>
    </>
  )
}
