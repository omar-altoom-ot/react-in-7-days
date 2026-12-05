import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight, BarChart3, BookOpen, CalendarDays, Check, ChevronRight, CodeXml,
  Layers3, LockKeyhole, Map, Pause, Play, Sparkles,
} from 'lucide-react'
import { days, modules, moduleUrl } from '../content/course'
import { dayIcons } from '../components/icons'

import { moduleProgress } from '../content/progress'

function DayCard({ day, completion }) {
  const { t } = useTranslation()
  const Icon = dayIcons[day.id - 1]
  const started = day.modules.some((id) => completion[id] > 0)
  const first = day.modules.find((id) => modules[id - 1].concepts.length)
  const remaining = day.modules.find((id) => modules[id - 1].concepts.length && completion[id] < 1)
  const finished = !!first && day.modules.every((id) => completion[id] === 1)
  const action = day.id === 7 ? t('explore') : t(finished ? 'reviewDay' : started ? 'continueDay' : 'available')
  const destination = day.id === 7 ? '/capstone' : first && moduleUrl(remaining ?? first)
  return (
    <article className="day-card" data-color={day.color} style={{ '--card-delay': (day.id - 1) * 55 + 'ms' }}>
      <div className="flex items-center justify-between">
        <span className="icon-tile day-icon"><Icon size={23} strokeWidth={1.8} /></span>
        <span className="day-tag">{t('dayLabel', { day: String(day.id).padStart(2, '0') })}</span>
      </div>
      <h3>{t('days.' + day.id + '.title')}</h3>
      <p>{t('days.' + day.id + '.description')}</p>
      <ul className="day-modules">
        {day.modules.map((id) => (
          <li key={id}>
            <Link to={moduleUrl(id)}>
              <span>{t('moduleLabel', { module: id })}</span>
              <strong>{t('modules.' + id + '.title')}</strong>
              {completion[id] === 1
                ? <Check size={14} className="success-color" />
                : modules[id - 1].concepts.length ? <ChevronRight size={14} className="directional" /> : <LockKeyhole size={13} />}
            </Link>
          </li>
        ))}
        {day.id === 7 && <li><Link to="/capstone"><span>{t('dayProject')}</span><strong>{t('capstone')}</strong><ChevronRight size={14} className="directional" /></Link></li>}
      </ul>
      <div className="day-footer">
        <span><Layers3 size={14} />{t(day.id === 7 ? 'dayProject' : day.modules.length === 1 ? 'dayModule' : 'dayModules', { count: day.modules.length })}</span>
        {destination ? <Link to={destination}>{action}<ArrowRight size={15} className="directional" /></Link> : <span><LockKeyhole size={13} />{t('planned')}</span>}
      </div>
    </article>
  )
}

export default function Home() {
  const { t } = useTranslation()
  const progress = useSelector((state) => state.progress)
  const [animated, setAnimated] = useState(true)
  const completion = Object.fromEntries(modules.map((module) => [
    module.id, moduleProgress(module, progress, t('modules.' + module.id + '.task.items', { returnObjects: true })),
  ]))
  const stages = Object.values(completion)
  const completed = stages.filter((value) => value === 1).length
  const percentage = Math.round((stages.reduce((sum, value) => sum + value, 0) / modules.length) * 100)
  const resumeTo = progress.last ? moduleUrl(progress.last.id, progress.last.concept) : moduleUrl(1)

  return (
    <div className="frame home">
      <section className="hero" data-animated={animated} aria-labelledby="course-title">
        <div className="hero-art" aria-hidden="true">
          <div className="hero-image" />
          <div className="orbit-tracer"><i /></div>
          <div className="orbital-dots"><i /><i /><i /></div>
          <span className="art-chip art-code" dir="ltr"><CodeXml size={16} /> JSX</span>
          <span className="art-chip art-react" dir="ltr"><span /> React 18</span>
        </div>
        <div className="hero-copy">
          <span className="hero-eyebrow"><Sparkles size={15} strokeWidth={2.1} />{t('heroEyebrow')}</span>
          <h1 id="course-title">{t('heroTitle')} <em>{t('heroAccent')}</em></h1>
          <p>{t('heroText')}</p>
          <div className="hero-actions">
            <Link to={resumeTo} className="button primary">{t(progress.last ? 'resume' : 'start')}<ArrowRight size={18} className="directional" /></Link>
            <Link to="/#roadmap" className="button hero-secondary"><Map size={17} />{t('viewRoadmap')}</Link>
          </div>
          <div className="hero-stats">
            <span><CalendarDays />{t('heroDays')}</span><span><BookOpen />{t('heroModules')}</span><span><CodeXml />{t('heroLabs')}</span>
          </div>
        </div>
        <button className="icon-button art-motion" onClick={() => setAnimated(!animated)} aria-label={t(animated ? 'pauseMotion' : 'resumeMotion')}>
          {animated ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </section>
      <section className="progress-panel" aria-labelledby="progress-heading">
        <div className="progress-identity">
          <span className="icon-tile progress-icon"><BarChart3 size={24} strokeWidth={2} /></span>
          <div><h2 id="progress-heading">{t('progressTitle')}</h2><p>{t('progressCount', { count: completed, total: modules.length })}</p></div>
        </div>
        <div className="progress-bar-wrap">
          <span className="progress-number" dir="ltr">{percentage}%</span>
          <progress value={percentage} max="100" aria-labelledby="progress-heading" />
        </div>
        <Link to={resumeTo} className="button progress-link">{t(progress.last ? 'continue' : 'start')}<ArrowRight size={17} className="directional" /></Link>
      </section>
      <section id="roadmap" tabIndex={-1} className="roadmap" aria-labelledby="roadmap-title">
        <header className="roadmap-header">
          <div>
            <span className="section-kicker"><Map size={15} />{t('roadmap')}</span>
            <h2 id="roadmap-title">{t('roadmapTitle')}</h2>
            <p>{t('roadmapText')}</p>
          </div>
          <span className="roadmap-count"><CalendarDays size={15} />{t('heroDays')}</span>
        </header>
        <div className="roadmap-grid">{days.map((day) => <DayCard key={day.id} day={day} completion={completion} />)}</div>
      </section>
    </div>
  )
}
