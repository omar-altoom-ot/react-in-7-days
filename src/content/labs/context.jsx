import { createContext, useContext, useState } from 'react'

const Theme = createContext('light')
function Preview({ labels }) {
  const theme = useContext(Theme)
  const dark = theme === 'dark'
  return <p style={{ background: dark ? '#211735' : '#f2eaff',
    color: dark ? '#f2eaff' : '#211735', padding: 12 }}>{dark ? labels[2] : labels[1]}</p>
}
export default function App({ labels = ['Toggle demo theme', 'Light theme', 'Dark theme'] }) {
  const [theme, setTheme] = useState('light')
  const toggle = () => setTheme(value => value === 'light' ? 'dark' : 'light')
  return (
    <Theme.Provider value={theme}>
      <button onClick={toggle}>{labels[0]}</button>
      <Preview labels={labels} />
    </Theme.Provider>
  )
}
