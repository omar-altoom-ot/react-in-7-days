const entry = `import { createRoot } from 'react-dom/client'
import App from './App'
createRoot(document.getElementById('root')).render(<App />)`

const apps = {
  spa: `import { useState } from 'react'

export default function App() {
  const [view, setView] = useState('Home')
  return (
    <main>
      <button onClick={() => setView('Home')}>Home</button>
      <button onClick={() => setView('About')}>About</button>
      <h1>{view}</h1>
    </main>
  )
}`,
  'building-blocks': `function Badge() {
  return <p>✦ React learner</p>
}

export default function App() {
  return <main><Badge /></main>
}`,
  setup: `export default function App() {
  return <h1>Hello, Vite!</h1>
}`,
  jsx: `export default function App() {
  const name = 'Maya'
  return <h1 className="greeting">Hello, {name}!</h1>
}`,
  lists: `export default function App() {
  const fruit = [
    { id: 'pear', name: 'Pear' },
    { id: 'apple', name: 'Apple' },
  ]
  return <ul>{fruit.map(item => <li key={item.id}>{item.name}</li>)}</ul>
}`,
  'virtual-dom': `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main>
      <h1>Counter</h1>
      <button onClick={() => setCount(n => n + 1)}>Count: {count}</button>
    </main>
  )
}`,
  'component-types': `import { Component } from 'react'

function Greeting() {
  return <h2>Hello from a function!</h2>
}

class LegacyGreeting extends Component {
  render() { return <h2>Hello from a class!</h2> }
}

export default function App() {
  return <main><Greeting /><LegacyGreeting /></main>
}`,
  props: `function Profile({ name, level }) {
  return <p>{name} — {level}</p>
}

export default function App() {
  return <main><Profile name="Maya" level="Beginner" /></main>
}`,
  composition: `function Panel({ children }) {
  return (
    <section style={{ border: '1px solid rebeccapurple', padding: 12 }}>
      {children}
    </section>
  )
}

export default function App() {
  return <Panel><p>Bring an idea.</p></Panel>
}`,
}

const edits = {
  spa: ['<h1>{view}', "<button onClick={() => setView('Contact')}>Contact</button>\n      <h1>{view}"],
  'building-blocks': ['<Badge />', '<Badge /><Badge />'],
  setup: ['Hello, Vite!', 'My first React project'],
  jsx: ['<h1 className="greeting">Hello, {name}!</h1>', '<><h1 className="greeting">Hello, {name}!</h1><p>{name.toUpperCase()}</p></>'],
  lists: ["{ id: 'apple', name: 'Apple' },", "{ id: 'apple', name: 'Apple' },\n    { id: 'orange', name: 'Orange' },"],
  'virtual-dom': ['n + 1', 'n + 2'],
  'component-types': [
    "class LegacyGreeting extends Component {\n  render() { return <h2>Hello from a class!</h2> }\n}",
    'function LegacyGreeting() {\n  return <h2>Hello from a class!</h2>\n}',
  ],
  props: ['<Profile name="Maya" level="Beginner" />', '<Profile name="Maya" level="Beginner" /><Profile name="Omar" level="Practicing" />'],
  composition: ['<Panel><p>', '<Panel><h2>Quick note</h2><p>'],
}

export const introductoryExamples = Object.fromEntries(Object.entries(apps).map(([concept, code]) => {
  const setupFiles = concept === 'setup' ? [
    { name: 'Terminal', language: 'bash', code: 'npm create vite@latest welcome -- --template react\ncd welcome\nnpm install react@18 react-dom@18\nnpm run dev' },
    { name: 'src/main.jsx', code: entry },
  ] : []
  return [concept, {
    files: [...setupFiles, { name: concept === 'setup' ? 'src/App.jsx' : 'App.jsx', code }],
    starter: { '/App.js': code, '/index.js': entry },
    solution: code.replace(...edits[concept]),
  }]
}))
