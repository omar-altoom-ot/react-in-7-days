import { useRef } from 'react'

export default function App({ labels = ['Your name', 'Focus the field'] }) {
  const inputRef = useRef(null)
  return (
    <div>
      <label>{labels[0]} <input ref={inputRef} /></label>
      <button onClick={() => inputRef.current?.focus()}>{labels[1]}</button>
    </div>
  )
}
