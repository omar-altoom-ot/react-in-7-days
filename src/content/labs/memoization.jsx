import { memo, useCallback, useMemo, useState } from 'react'

const FilterBox = memo(function FilterBox({ onClear, label }) {
  return <button onClick={onClear}>{label}</button>
})
const defaultLabels = ['Find a fruit', 'Clear filter', 'Toggle note', 'Filter by typing', 'Apple', 'Pear', 'Plum']
export default function App({ labels = defaultLabels }) {
  const [query, setQuery] = useState('')
  const [note, setNote] = useState(false)
  const matches = useMemo(
    () => labels.slice(4).filter(fruit => fruit.toLowerCase().includes(query.trim().toLowerCase())),
    [labels, query],
  )
  const clear = useCallback(() => setQuery(''), [])
  return (
    <div>
      <label>{labels[0]} <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <FilterBox onClear={clear} label={labels[1]} />
      <button aria-pressed={note} onClick={() => setNote(value => !value)}>{labels[2]}</button>
      {note && <p>{labels[3]}</p>}
      <ul>{matches.map(fruit => <li key={fruit}>{fruit}</li>)}</ul>
    </div>
  )
}
