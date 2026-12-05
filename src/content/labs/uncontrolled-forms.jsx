import { useState } from 'react'

export default function App({ labels = ['Favorite fruit', 'Pear', 'Save', 'Saved'] }) {
  const [message, setMessage] = useState('')
  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setMessage(labels[3] + ': ' + fields.get('fruit'))
  }
  return (
    <form onSubmit={submit}>
      <label>{labels[0]} <input name="fruit" defaultValue={labels[1]} required /></label>
      <button type="submit">{labels[2]}</button>
      <p role="status">{message}</p>
    </form>
  )
}
