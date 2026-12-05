import { useEffect, useState } from 'react'
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})
export default function App({ labels = ['User ID', 'Loading…', 'Could not load this user.', 'Name', 'Email'] }) {
  const [id, setId] = useState('1')
  const [result, setResult] = useState({ status: 'loading' })
  useEffect(() => {
    const controller = new AbortController()
    async function loadUser() {
      setResult({ status: 'loading' })
      try {
        const { data } = await api.get('/users/' + id, { signal: controller.signal })
        if (!controller.signal.aborted) setResult({ status: 'ready', user: data })
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'error' })
      }
    }
    loadUser()
    return () => controller.abort()
  }, [id])
  return (
    <div>
      <label>{labels[0]} <select value={id} onChange={e => setId(e.target.value)}>
        <option value="1">1</option><option value="2">2</option><option value="999">999</option>
      </select></label>
      <div role="status">
        {result.status === 'ready' ? <p>{labels[3]}: {result.user.name} · {labels[4]}: {result.user.email}</p>
          : <p>{labels[result.status === 'loading' ? 1 : 2]}</p>}
      </div>
    </div>
  )
}
