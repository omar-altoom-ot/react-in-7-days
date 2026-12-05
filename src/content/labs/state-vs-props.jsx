import { useState } from 'react'

function Counter({ label, step }) {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(n => n + step)}>{label}: {count}</button>
}
export default function App({ labels = ['Score', 'Step'] }) {
  const [step, setStep] = useState(1)
  return (
    <div>
      <label>{labels[1]} <select value={step} onChange={e => setStep(Number(e.target.value))}>
        <option value={1}>1</option>
        <option value={2}>2</option>
      </select></label>
      <Counter label={labels[0]} step={step} />
    </div>
  )
}
