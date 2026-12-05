import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ChevronDown, Globe2, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { modules, moduleUrl } from '../content/course'
import { languages } from '../i18n'
import { setLanguage } from '../store'
import { useTheme } from '../theme-context'

export function Brand() {
  const { t } = useTranslation()
  return <Link className="brand" to="/"><img src={import.meta.env.BASE_URL + 'react-course.svg'} width="34" height="34" alt="" />{t('brand')}</Link>
}

function CourseSearch({ dialog }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean)
  const matchesText = (text) => terms.every((term) => normalize(text).includes(term))
  const results = terms.length ? modules.flatMap(({ id, concepts }) => {
    const title = t('modules.' + id + '.title')
    const module = [title, t('modules.' + id + '.description'), t('moduleLabel', { module: id })].join(' ')
    const lessonResults = concepts.flatMap((concept) => {
      const lesson = t('lessons.' + concept, { returnObjects: true })
      return matchesText([lesson.title, lesson.explanation, id, concept].join(' ')) ? [
        { title: lesson.title, subtitle: title, path: moduleUrl(id, concept) },
      ] : []
    })
    return [
      ...lessonResults,
      ...(matchesText(module) ? [{ title, subtitle: t('moduleLabel', { module: id }), path: moduleUrl(id) }] : []),
    ]
  }).slice(0, 12) : []

  function openResult(path) {
    dialog.current.close()
    setQuery('')
    navigate(path)
  }

  return (
    <dialog className="search-dialog" ref={dialog} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current.close()
    }} onClose={() => setQuery('')} aria-label={t('search')}>
      <div className="search-inner">
        <form className="search-entry" onSubmit={(event) => {
          event.preventDefault()
          if (results.length) openResult(results[0].path)
        }}>
          <Search size={21} />
          <input autoFocus type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            aria-label={t('search')} placeholder={t('searchPlaceholder')} />
          <button className="icon-button" type="button" onClick={() => dialog.current.close()} aria-label={t('close')}><X size={19} /></button>
        </form>
        <div className="search-results" aria-live="polite">
          {results.map(({ title, subtitle, path }) => (
            <button key={path} className="search-result" onClick={() => openResult(path)}>
              <span><strong>{title}</strong><small>{subtitle}</small></span><ArrowRight className="directional" size={17} />
            </button>
          ))}
          {!results.length && <p>{terms.length ? t('searchEmpty') : t('searchPrompt')}</p>}
        </div>
      </div>
    </dialog>
  )
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const dialog = useRef(null)
  const [expandedAt, setExpandedAt] = useState(null)
  const menuOpen = expandedAt === location.key
  const { theme, toggle } = useTheme()
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  const activeLanguage = languages.find(({ id }) => id === i18n.language)

  useEffect(() => {
    function onKey(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!dialog.current.open) dialog.current.showModal()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="site-header">
      <Link className="skip-link" to={{ pathname: location.pathname, search: location.search, hash: '#main-content' }}>{t('skip')}</Link>
      <div className="frame header-inner">
        <Brand />
        <nav aria-label={t('menu')} id="main-nav" className={menuOpen ? 'top-nav expanded' : 'top-nav'}>
          <Link to="/" className={!location.hash && location.pathname === '/' ? 'active' : undefined} onClick={() => setExpandedAt(null)}>{t('home')}</Link>
          <Link to="/#roadmap" className={location.pathname === '/' && location.hash === '#roadmap' ? 'active' : undefined} onClick={() => setExpandedAt(null)}>{t('roadmap')}</Link>
          <NavLink to="/cheat-sheet" onClick={() => setExpandedAt(null)}>{t('cheat')}</NavLink>
          <NavLink to="/capstone" onClick={() => setExpandedAt(null)}>{t('capstone')}</NavLink>
        </nav>
        <div className="header-actions">
          <button className="search-trigger" onClick={() => dialog.current.showModal()} aria-label={t('search')}>
            <Search size={17} /><span>{t('search')}</span><kbd dir="ltr">⌘ K</kbd>
          </button>
          <div className="language-control">
            <Globe2 size={17} aria-hidden="true" /><span aria-hidden="true">{activeLanguage?.short}</span><ChevronDown size={12} aria-hidden="true" />
            <select aria-label={t('language')} value={i18n.language} onChange={(event) => dispatch(setLanguage(event.target.value))}>
              {languages.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </div>
          <button className="icon-button" onClick={toggle} aria-label={t(theme === 'dark' ? 'light' : 'dark')}><ThemeIcon size={18} /></button>
          <button className="icon-button menu-trigger" aria-label={t(menuOpen ? 'close' : 'menu')} aria-expanded={menuOpen}
            aria-controls="main-nav" onClick={() => setExpandedAt(menuOpen ? null : location.key)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      <CourseSearch dialog={dialog} />
    </header>
  )
}
