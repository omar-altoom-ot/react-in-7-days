import { Component, lazy, Suspense, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, CodeXml, Copy, Play, RotateCcw,
} from 'lucide-react'
import Prism from 'prismjs'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-bash'
import { answer, resetQuiz } from '../store'
import { useTheme } from '../theme-context'

const Sandpack = lazy(() => import('@codesandbox/sandpack-react').then(({ Sandpack }) => ({ default: Sandpack })))
const emptyAnswers = {}

export function LessonSection({ title, icon: Icon, color, children, id }) {
  return (
    <section id={id} className="lesson-panel" data-color={color}>
      <h3 className="panel-heading"><span className="icon-tile section-icon"><Icon size={19} /></span>{title}</h3>
      {children}
    </section>
  )
}

function Highlighted({ code, language = 'jsx', comments = [], showComments = false }) {
  const grammar = Prism.languages[language] ?? Prism.languages.javascript
  return (
    <pre className="code-scroll" dir="ltr" tabIndex={0}><code>
      {code.split('\n').map((line, index) => (
        <span className="code-row" key={index}>
          <span className="code-number" aria-hidden="true">{index + 1}</span>
          <span>
            <span dangerouslySetInnerHTML={{ __html: Prism.highlight(line, grammar, language) }} />
            {showComments && comments[index] && <span className="line-comment"> {language === 'bash' ? '#' : '//'} <bdi>{comments[index]}</bdi></span>}
          </span>
        </span>
      ))}
    </code></pre>
  )
}

function annotateFiles(files, comments) {
  let offset = 0
  return files.map((file) => ({
    ...file,
    lineComments: file.code.split('\n').map((line) => line.trim() ? comments[offset++] : null),
  }))
}

export function CodeExample({ files, comments }) {
  const { t } = useTranslation()
  const [annotated, setAnnotated] = useState(true)
  const [result, setResult] = useState(null)
  return (
    <>
      <label className="check-label comment-choice"><input type="checkbox" checked={annotated} onChange={(event) => setAnnotated(event.target.checked)} />{t('comments')}</label>
      <div className="code-files">
        {annotateFiles(files, comments).map(({ name, code, language, lineComments }) => (
            <div className="code-block" key={name}>
              <div className="code-toolbar"><span dir="ltr"><CodeXml size={15} />{name}</span>
                <button type="button" className="small-action" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(code)
                    setResult({ name, status: 'copied' })
                  } catch {
                    setResult({ name, status: 'copyError' })
                  }
                }}>
                  {result?.name === name && result.status === 'copied' ? <Check size={14} /> : <Copy size={14} />}
                  {t(result?.name === name && result.status === 'copied' ? 'copied' : 'copy')}
                </button>
              </div>
              <Highlighted code={code} language={language} comments={lineComments} showComments={annotated} />
            </div>
        ))}
      </div>
      <span className="sr-only" role="status">{result && t(result.status)}</span>
      {result?.status === 'copyError' && <p>{t('copyError')}</p>}
    </>
  )
}

export function Flow({ steps }) {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  return (
    <div className="flow">
      <ol className="flow-steps" style={{ '--steps': steps.length }}>
        {steps.map(({ label }, index) => (
          <li key={label} data-status={index === current ? 'active' : index < current ? 'past' : undefined}>
            <button onClick={() => setCurrent(index)} aria-current={index === current ? 'step' : undefined}>
              <span>{index < current ? <Check size={14} /> : index + 1}</span>{label}
            </button>
            {index < steps.length - 1 && <svg className="flow-arrow directional" viewBox="0 0 24 16" fill="none" aria-hidden="true">
              <path d="M1 8h20m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>}
          </li>
        ))}
      </ol>
      <div className="flow-detail" aria-live="polite">
        <div key={current} className="flow-message"><small>{t('step', { current: current + 1, total: steps.length })}</small><p>{steps[current].description}</p></div>
        <div className="flow-actions">
          <button className="icon-button" aria-label={t('previousStep')} disabled={current === 0} onClick={() => setCurrent(current - 1)}><ArrowLeft className="directional" size={16} /></button>
          <button className="button secondary compact" onClick={() => setCurrent((current + 1) % steps.length)}>
            {t(current + 1 === steps.length ? 'restartFlow' : 'nextStep')}
            {current + 1 === steps.length ? <RotateCcw size={15} /> : <ArrowRight size={15} className="directional" />}
          </button>
        </div>
      </div>
    </div>
  )
}

class EditorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p role="alert">{this.props.message}</p> : this.props.children }
}

export function Playground({ example, challenge }) {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [started, setStarted] = useState(false)
  const [solution, setSolution] = useState(false)
  return (
    <>
      <p className="lesson-copy">{t('editorHint')}</p>
      <div className="challenge"><strong>{t('challenge')}</strong><p>{challenge}</p></div>
      <div className="playground-actions">
        {!started && <button className="button primary compact" onClick={() => setStarted(true)}><Play size={15} />{t('runPlayground')}</button>}
        <button className="button secondary compact" aria-expanded={solution} onClick={() => setSolution(!solution)}>
          {t(solution ? 'hideSolution' : 'showSolution')}<ChevronDown className={solution ? 'turned' : ''} size={16} />
        </button>
      </div>
      {started && (
        <div className="editor-frame" dir="ltr">
          <EditorBoundary message={t('editorError')}>
            <Suspense fallback={<p role="status">{t('loadingEditor')}</p>}>
              <Sandpack theme={theme} template="react" files={example.starter}
                customSetup={{ dependencies: { react: '18.3.1', 'react-dom': '18.3.1', ...example.dependencies } }}
                options={{
                  visibleFiles: ['/App.js', '/index.js'], activeFile: '/App.js', showLineNumbers: true, editorHeight: 330,
                  wrapContent: true, externalResources: example.externalResources,
                }} />
            </Suspense>
          </EditorBoundary>
        </div>
      )}
      {solution && <div className="code-block solution"><Highlighted code={example.solution} /></div>}
    </>
  )
}

export function Quiz({ concept, questions }) {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const answers = useSelector((state) => state.progress.quizzes[concept] ?? emptyAnswers)
  const score = Object.values(answers).filter(({ correct }) => correct).length
  return (
    <div className="quiz">
      <div className="quiz-score"><strong role="status">{t('score', { count: score, total: questions.length })}</strong>
        {Object.keys(answers).length > 0 && <button className="small-action" onClick={() => dispatch(resetQuiz(concept))}><RotateCcw size={15} />{t('resetQuiz')}</button>}
      </div>
      {questions.map(({ question, options, answer: correct, feedback }, index) => {
        const selected = answers[index]
        return (
          <fieldset key={index} className="quiz-question">
            <legend><span>{index + 1}.</span> {question}</legend>
            <div className="quiz-options">
              {options.map((option, choice) => (
                <label key={choice} className="quiz-option" data-result={selected?.choice === choice ? (selected.correct ? 'correct' : 'incorrect') : undefined}>
                  <input type="radio" checked={selected?.choice === choice} name={concept + '-' + index}
                    onChange={() => dispatch(answer({ concept, question: index, choice, correct: choice === correct }))} />
                  {option}
                </label>
              ))}
            </div>
            <div aria-live="polite">
              {selected && <p className={selected.correct ? 'success-color' : 'error-color'}>
                <strong>{t(selected.correct ? 'correct' : 'incorrect')}.</strong> {feedback}
              </p>}
            </div>
          </fieldset>
        )
      })}
    </div>
  )
}

export function Checklist({ items, checked, onToggle }) {
  return (
    <ul className="checklist">
      {items.map((item, index) => (
        <li key={index}><label className="check-label"><input type="checkbox" checked={!!checked?.[index]} onChange={() => onToggle(index)} />{item}</label></li>
      ))}
    </ul>
  )
}
