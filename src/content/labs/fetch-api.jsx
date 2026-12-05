import { useEffect, useState } from 'react'

const usersUrl = 'https://jsonplaceholder.typicode.com/users'
export default function App({ labels = ['Loading users…', 'Could not load users.', 'No users.', 'Retry', 'Simulate error'] }) {
  const [request, setRequest] = useState({ attempt: 0, fail: false })
  const [result, setResult] = useState({ status: 'loading' })
  useEffect(() => {
    const controller = new AbortController()
    async function loadUsers() {
      setResult({ status: 'loading' })
      try {
        const url = request.fail ? usersUrl + '/missing' : usersUrl
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('HTTP ' + response.status)
        const users = await response.json()
        if (!controller.signal.aborted) setResult({ status: 'ready', users })
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'error' })
      }
    }
    loadUsers()
    return () => controller.abort()
  }, [request])
  function reload(fail) {
    setRequest(value => ({ attempt: value.attempt + 1, fail }))
  }
  return (
    <div>
      <button onClick={() => reload(false)}>{labels[3]}</button>
      <button onClick={() => reload(true)}>{labels[4]}</button>
      <div role="status">
        {result.status === 'loading' && <p>{labels[0]}</p>}
        {result.status === 'error' && <p>{labels[1]}</p>}
        {result.status === 'ready' && (result.users.length
          ? <ul>{result.users.slice(0, 4).map(user => <li key={user.id}>{user.name}</li>)}</ul>
          : <p>{labels[2]}</p>)}
      </div>
    </div>
  )
}
