import { useState } from 'react'

export default function App({ labels = ['Toggle emphasis', 'Tailwind card'] }) {
  const [highlight, setHighlight] = useState(false)
  const colors = highlight ? 'bg-violet-800 text-white' : 'bg-slate-100 text-slate-900'
  return (
    <div className={'space-y-3 rounded-xl p-4 ' + colors}>
      <p className="text-lg font-semibold">{labels[1]}</p>
      <button type="button" aria-pressed={highlight} onClick={() => setHighlight(value => !value)}>
        {labels[0]}
      </button>
    </div>
  )
}
