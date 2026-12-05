import { useEffect, useState } from 'react'
import axios from 'axios'

function useTodo(id) {
  const [result, setResult] = useState({ status: 'loading' })
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setResult({ status: 'loading' })
      try {
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos/' + id, {
          signal: controller.signal,
        })
        if (!controller.signal.aborted) setResult({ status: 'ready', data })
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'error' })
      }
    }
    load()
    return () => controller.abort()
  }, [id])
  return result
}
export default function App({ labels = ['Next task', 'Loading…', 'Request failed.', 'Task'] }) {
  const [id, setId] = useState(1)
  const result = useTodo(id)
  const message = result.status === 'ready' ? result.data.title : labels[result.status === 'loading' ? 1 : 2]
  return <div><button onClick={() => setId(n => n % 3 + 1)}>{labels[0]}</button>
    <p aria-live="polite">{labels[3]} {id}: {message}</p></div>
}
