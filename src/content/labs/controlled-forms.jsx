import { useState } from 'react'

export default function App({ labels = ['Display name', 'Join', 'Use at least 3 characters.', 'Saved'] }) {
  const [name, setName] = useState('')
  const [result, setResult] = useState('')
  const [invalid, setInvalid] = useState(false)
  function submit(event) {
    event.preventDefault()
    const clean = name.trim()
    setInvalid(clean.length < 3)
    setResult(clean.length < 3 ? labels[2] : labels[3] + ': ' + clean)
  }
  return (
    <form onSubmit={submit}>
      <label>{labels[0]} <input value={name} aria-invalid={invalid} onChange={e => setName(e.target.value)} /></label>
      <button type="submit">{labels[1]}</button>
      <p role="status">{result}</p>
    </form>
  )
}
