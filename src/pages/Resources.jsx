import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { ArrowRight, BookOpen, ClipboardList, Database, Rocket, Target } from 'lucide-react'
import { availableModules, moduleUrl } from '../content/course'
import { toggleCapstone } from '../store'
import { Checklist, Flow, LessonSection } from '../components/LessonParts'

const hooks = ['useState', 'useEffect', 'useRef', 'useMemo', 'useCallback', 'useContext']

export function CheatSheet() {
  const { t } = useTranslation()
  const descriptions = t('hooks', { returnObjects: true })
  return (
    <div className="frame resource-page">
      <header className="page-banner"><span className="icon-tile"><BookOpen size={23} /></span><h1>{t('cheat')}</h1><p>{t('cheatDescription')}</p></header>
      <div className="resource-grid">
        <LessonSection title={t('hooksTitle')} icon={BookOpen} color="violet">
          <dl className="hook-list">
            {descriptions.map((description, index) => <div key={index}>
              <dt>{hooks[index] ? <code dir="ltr">{hooks[index]}</code> : t('customHook')}</dt><dd>{description}</dd>
            </div>)}
          </dl>
        </LessonSection>
        <LessonSection title={t('reduxTitle')} icon={Database} color="mint">
          <Flow steps={t('reduxFlow', { returnObjects: true })} />
        </LessonSection>
      </div>
    </div>
  )
}

export function Capstone() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { capstone, quizzes } = useSelector((state) => state.progress)
  const tasks = t('capstoneTasks', { returnObjects: true })
  const weak = availableModules.flatMap(({ id, concepts }) => concepts.flatMap((concept) => {
    const attempts = Object.values(quizzes[concept] ?? {})
    const length = t('lessons.' + concept + '.quiz', { returnObjects: true }).length
    const score = attempts.filter(({ correct }) => correct).length
    return attempts.length === length && score < length ? [{ id, concept, score, length }] : []
  }))
  const done = tasks.filter((_, index) => capstone[index]).length

  return (
    <div className="frame resource-page">
      <header className="page-banner"><span className="hero-eyebrow"><Rocket size={17} />{t('dayLabel', { day: '07' })}</span>
        <h1>{t('capstone')}</h1><p>{t('capstoneDescription')}</p>
      </header>
      <div className="resource-grid">
        <LessonSection title={t('requirements')} icon={ClipboardList} color="violet">
          <p className="lesson-copy">{t('capstoneBrief')}</p>
          <p className="capstone-count" aria-live="polite">{t('capstoneCount', { count: done, total: tasks.length })}</p>
          <progress value={done} max={tasks.length} aria-label={t('requirements')} />
          <Checklist items={tasks} checked={capstone} onToggle={(index) => dispatch(toggleCapstone(index))} />
        </LessonSection>
        <LessonSection title={t('revision')} icon={Target} color="mint">
          {weak.length ? <ul className="weak-list">{weak.map(({ id, concept, score, length }) =>
            <li key={concept}><Link to={moduleUrl(id, concept) + '#quiz'}>
              <span>{t('lessons.' + concept + '.title')}</span><small>{t('score', { count: score, total: length })}</small><ArrowRight className="directional" size={16} />
            </Link></li>)}</ul> : <p className="lesson-copy">{t('revisionEmpty')}</p>}
        </LessonSection>
      </div>
    </div>
  )
}
