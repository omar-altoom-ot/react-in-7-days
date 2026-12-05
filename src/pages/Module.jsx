import { useEffect, useMemo } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight, BookOpen, Check, ChevronRight, ClipboardList, CodeXml, FlaskConical, Gamepad2,
  Lightbulb, LockKeyhole, Network, NotebookPen,
} from 'lucide-react'
import { modules, moduleUrl } from '../content/course'
import { moduleProgress } from '../content/progress'
import { introductoryExamples } from '../content/examples'
import { getLabExample } from '../content/labs'
import { toggleConcept, toggleTask, visit } from '../store'
import { moduleIcons, conceptIcons } from '../components/icons'
import { Checklist, CodeExample, Flow, LessonSection, Playground, Quiz } from '../components/LessonParts'
import LiveDemo from '../components/LiveDemo'

function Sidebar({ current }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const progress = useSelector((state) => state.progress)
  return (
    <aside className="module-sidebar">
      <nav aria-label={t('course')}>
        <h2>{t('course')}</h2>
        {modules.map(({ id, concepts }) => {
          const Icon = moduleIcons[id - 1]
          const items = t('modules.' + id + '.task.items', { returnObjects: true })
          const finished = moduleProgress({ id, concepts }, progress, items) === 1
          return (
            <Link className="module-nav-link" to={moduleUrl(id)} key={id} aria-current={id === current ? 'page' : undefined}>
              <Icon size={16} />
              <span>{t('modules.' + id + '.title')}</span>
              {finished ? <Check size={15} className="success-color" /> : !concepts.length && <LockKeyhole size={12} />}
            </Link>
          )
        })}
      </nav>
      <label className="mobile-module-select">{t('course')}
        <select value={current} onChange={(event) => navigate(moduleUrl(event.target.value))}>
          {modules.map(({ id, concepts }) => <option key={id} value={id}>{t('modules.' + id + '.title')}{concepts.length ? '' : ' · ' + t('planned')}</option>)}
        </select>
      </label>
    </aside>
  )
}

function ModuleContent({ module, concept }) {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const { id, concepts } = module
  const finished = useSelector((state) => state.progress.concepts)
  const tasks = useSelector((state) => state.progress.tasks[id])
  const language = i18n.language
  const direction = i18n.dir()
  const lesson = useMemo(() => t('lessons.' + concept, { returnObjects: true, lng: language }), [t, concept, language])
  const data = t('modules.' + id, { returnObjects: true })
  const example = useMemo(
    () => introductoryExamples[concept] ?? getLabExample(concept, lesson.demo, language, direction),
    [concept, lesson.demo, language, direction],
  )
  const ConceptIcon = conceptIcons[concept]
  const nextConcept = concepts[concepts.indexOf(concept) + 1]
  const next = modules[id]

  useEffect(() => {
    dispatch(visit({ id, concept }))
  }, [id, concept, dispatch])

  return (
    <>
      <nav className="concept-nav" aria-label={t('concepts')}>
        {concepts.map((key) => {
          const Icon = conceptIcons[key]
          return <Link key={key} to={moduleUrl(id, key)} aria-current={key === concept ? 'page' : undefined}>
            {finished[key] ? <Check size={16} className="success-color" /> : <Icon size={17} />}
            {t('lessons.' + key + '.title')}
          </Link>
        })}
      </nav>
      <article className="lesson-body" key={concept}>
        <h2 className="concept-heading"><span className="icon-tile"><ConceptIcon size={22} /></span>{lesson.title}</h2>
        <LessonSection title={t('explain')} icon={Lightbulb} color="violet">
          <p className="lesson-copy">{lesson.explanation}</p>
        </LessonSection>
        <LessonSection title={t('code')} icon={CodeXml} color="sky">
          <CodeExample files={example.files} comments={lesson.comments} />
        </LessonSection>
        <LessonSection title={t('diagram')} icon={Network} color="mint">
          <Flow steps={lesson.diagramSteps} />
        </LessonSection>
        <LessonSection title={t('playground')} icon={FlaskConical} color="pink">
          <Playground example={example} challenge={lesson.challenge} />
        </LessonSection>
        <LessonSection title={t('demo')} icon={Gamepad2} color="amber">
          <LiveDemo concept={concept} labels={lesson.demo} />
        </LessonSection>
        <LessonSection id="quiz" title={t('quiz')} icon={NotebookPen} color="violet">
          <Quiz concept={concept} questions={lesson.quiz} />
        </LessonSection>
        <LessonSection title={t('task')} icon={ClipboardList} color="sky">
          <p className="checklist-title">{data.task.title}</p>
          <Checklist items={data.task.items} checked={tasks} onToggle={(item) => dispatch(toggleTask({ module: id, item }))} />
        </LessonSection>
        <LessonSection title={t('summary')} icon={BookOpen} color="mint">
          <p className="lesson-copy">{data.summary}</p>
          <div className="lesson-actions">
            <button className="button secondary" aria-pressed={!!finished[concept]} onClick={() => dispatch(toggleConcept(concept))}>
              <Check size={18} />{t(finished[concept] ? 'marked' : 'mark')}
            </button>
            {nextConcept && <Link to={moduleUrl(id, nextConcept)} className="button secondary">{t('nextConcept')}<ChevronRight className="directional" size={17} /></Link>}
            <Link to={next ? moduleUrl(next.id) : '/capstone'} className="button primary">{t(next ? 'nextModule' : 'goCapstone')}<ArrowRight size={17} className="directional" /></Link>
          </div>
        </LessonSection>
      </article>
    </>
  )
}

export default function Module() {
  const { id, concept } = useParams()
  const { t } = useTranslation()
  const module = modules.find(({ id: key }) => String(key) === id)
  if (!module) return <Navigate to="/#roadmap" replace />
  const selected = module.concepts.includes(concept) ? concept : module.concepts[0]
  if (selected && concept && concept !== selected) return <Navigate to={moduleUrl(id, selected)} replace />
  const Icon = moduleIcons[module.id - 1]
  const data = t('modules.' + id, { returnObjects: true })
  return (
    <div className="frame module-layout">
      <Sidebar current={module.id} />
      <div className="module-main">
        <header className="page-banner">
          <span className="hero-eyebrow"><Icon size={16} />{t('moduleLabel', { module: id })}</span>
          <h1>{data.title}</h1><p>{data.description}</p>
        </header>
        {selected ? <ModuleContent module={module} concept={selected} /> :
          <section className="lesson-panel pending-panel">
            <span className="icon-tile"><LockKeyhole size={22} /></span>
            <h2>{t('pendingTitle')}</h2><p>{t('pendingText')}</p>
            <Link to="/#roadmap" className="button secondary">{t('backRoadmap')}<ArrowRight className="directional" size={17} /></Link>
          </section>}
      </div>
    </div>
  )
}
