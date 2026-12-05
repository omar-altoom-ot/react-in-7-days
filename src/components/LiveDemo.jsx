import { Component, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Check, CircleUserRound, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react'
import { labDemos } from '../content/labs'

function DemoButton({ children, active, ...props }) {
  return <button type="button" className="button secondary compact" aria-pressed={active} {...props}>{children}</button>
}

function Views({ labels }) {
  const [view, setView] = useState(0)
  return <><div className="demo-controls">{labels.slice(0, 2).map((label, index) =>
    <DemoButton key={index} active={view === index} onClick={() => setView(index)}>{label}</DemoButton>)}</div>
    <p className="demo-output" key={view} aria-live="polite">{labels[view + 2]}</p></>
}

function Badges({ labels }) {
  const [count, setCount] = useState(1)
  return <><div className="demo-controls"><DemoButton disabled={count >= 5} onClick={() => setCount(count + 1)}><Plus size={16} />{labels[1]}</DemoButton>
    <DemoButton disabled={count <= 1} onClick={() => setCount(count - 1)}><Minus size={16} />{labels[2]}</DemoButton></div>
    <ul className="demo-badges" aria-live="polite">{Array.from({ length: count }, (_, index) =>
      <li key={index}><Sparkles size={14} />{labels[0]}</li>)}</ul></>
}

function EditableGreeting({ labels, heading = false }) {
  const [entry, setEntry] = useState(null)
  const value = entry ?? (heading ? labels[0] : labels[1])
  const greeting = heading ? value : labels[2].replace('{{name}}', value)
  return <><div className="demo-controls">
    <label className="demo-input">{heading ? labels[1] : labels[0]}<input value={value} onChange={(event) => setEntry(event.target.value)} /></label>
    {heading && <DemoButton onClick={() => setEntry(null)}><RotateCcw size={15} />{labels[2]}</DemoButton>}
  </div><p className="demo-output" aria-live="polite">{greeting}</p></>
}

function ListDemo({ labels }) {
  const [reverse, setReverse] = useState(false)
  const ids = reverse ? [2, 1, 0] : [0, 1, 2]
  return <><DemoButton onClick={() => setReverse(!reverse)}>{labels[3]}</DemoButton>
    <ul className="demo-list" aria-live="polite">{ids.map((id) => <li key={id}>{labels[id]}</li>)}</ul></>
}

function DomDemo({ labels }) {
  const [count, setCount] = useState(0)
  return <><p className="demo-static">{labels[0]}</p><div className="demo-controls">
    <DemoButton onClick={() => setCount(count + 1)}><Plus size={15} />{labels[1]}</DemoButton>
    <p className="demo-counter" key={count} aria-live="polite">{labels[2]} <strong>{count}</strong></p></div></>
}

class ClassGreeting extends Component {
  render() { return <p className="demo-output">{this.props.label}</p> }
}

function FunctionGreeting({ label }) {
  return <p className="demo-output">{label}</p>
}

function TypesDemo({ labels }) {
  const [kind, setKind] = useState(0)
  return <><div className="demo-controls">{labels.slice(0, 2).map((label, index) =>
    <DemoButton key={index} active={kind === index} onClick={() => setKind(index)}>{label}</DemoButton>)}</div>
    <div aria-live="polite">{kind ? <ClassGreeting label={labels[3]} /> : <FunctionGreeting label={labels[2]} />}</div></>
}

function ProfileCard({ name, level }) {
  return <p className="profile-demo" aria-live="polite"><CircleUserRound size={26} /><span><strong>{name}</strong><small>{level}</small></span></p>
}

function PropsDemo({ labels }) {
  const [name, setName] = useState(null)
  const [level, setLevel] = useState(0)
  return <><div className="demo-controls">
    <label className="demo-input">{labels[0]}<input value={name ?? labels[2]} onChange={(event) => setName(event.target.value)} /></label>
    <label className="demo-input">{labels[1]}<select value={level} onChange={(event) => setLevel(Number(event.target.value))}>
      {[0, 1].map((index) => <option key={index} value={index}>{labels[index + 3]}</option>)}
    </select></label>
  </div><ProfileCard name={name ?? labels[2]} level={labels[level + 3]} /></>
}

function DemoPanel({ children }) {
  return <div className="demo-composition" aria-live="polite">{children}</div>
}

function CompositionDemo({ labels }) {
  const [checklist, setChecklist] = useState(false)
  return <><div className="demo-controls">
    <DemoButton active={!checklist} onClick={() => setChecklist(false)}>{labels[0]}</DemoButton>
    <DemoButton active={checklist} onClick={() => setChecklist(true)}>{labels[1]}</DemoButton>
  </div><DemoPanel>{checklist ? <ul><li><Check size={15} />{labels[3]}</li><li><Check size={15} />{labels[4]}</li></ul> : <p>{labels[2]}</p>}</DemoPanel></>
}

const demos = {
  spa: Views, 'building-blocks': Badges, jsx: EditableGreeting, lists: ListDemo, 'virtual-dom': DomDemo,
  'component-types': TypesDemo, props: PropsDemo, composition: CompositionDemo,
}

function RoutingDemo({ Lab, labels }) {
  const host = useRef(null)
  const root = useRef(null)

  useEffect(() => {
    // Each embedded router owns its own React tree and history.
    const mount = document.createElement('div')
    host.current.replaceChildren(mount)
    const isolated = createRoot(mount)
    root.current = isolated
    return () => queueMicrotask(() => isolated.unmount())
  }, [])

  useEffect(() => {
    root.current.render(<Lab labels={labels} />)
  }, [Lab, labels])

  return <div ref={host} />
}

export default function LiveDemo({ concept, labels }) {
  const Lab = labDemos[concept]
  if (Lab) {
    const isRoutingLab = concept === 'routes' || concept === 'nested-routes'
    return <div className="live-demo worked-demo">
      {isRoutingLab ? <RoutingDemo Lab={Lab} labels={labels} /> : <Lab labels={labels} />}
    </div>
  }
  const Demo = demos[concept] ?? EditableGreeting
  return <div className="live-demo"><Demo labels={labels} heading={concept === 'setup'} /></div>
}
