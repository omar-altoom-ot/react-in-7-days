import { useEffect, useState } from 'react'

export default function App({ labels = ['Start timer', 'Pause timer', 'Seconds'] }) {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setSeconds(n => n + 1), 1000)
    return () => clearInterval(timer)
  }, [running])
  return (
    <div>
      <button onClick={() => setRunning(value => !value)}>
        {running ? labels[1] : labels[0]}
      </button>
      <p>{labels[2]}: {seconds}</p>
    </div>
  )
}
