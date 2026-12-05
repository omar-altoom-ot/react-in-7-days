const sources = import.meta.glob('./labs/*.jsx', { eager: true, import: 'default', query: '?raw' })
const components = import.meta.glob('./labs/*.jsx', { eager: true, import: 'default' })
const indexByConcept = (files) => Object.fromEntries(Object.entries(files).map(([path, value]) => [
  path.split('/').at(-1).replace('.jsx', ''), value,
]))

const codeByConcept = indexByConcept(sources)
export const labDemos = indexByConcept(components)

const axios = { axios: '1.22.0' }
const router = { 'react-router-dom': '7.18.7' }
const toolkit = { '@reduxjs/toolkit': '2.16.0' }
const dependencies = {
  'custom-hooks': axios, 'axios-api': axios,
  routes: router, 'nested-routes': router,
  'redux-flow': toolkit, 'toolkit-slices': toolkit,
  'redux-react': { ...toolkit, 'react-redux': '9.3.1' },
}

const changes = {
  'state-vs-props': ['<option value={2}>2</option>', '<option value={2}>2</option>\n        <option value={5}>5</option>'],
  'state-updates': ['n => n + 1', 'n => n + 2'],
  'state-effects': ['<p>{labels[2]}: {seconds}</p>', '<button onClick={() => setSeconds(0)}>Reset</button>\n      <p>{labels[2]}: {seconds}</p>'],
  refs: [
    '<button onClick={() => inputRef.current?.focus()}>{labels[1]}</button>',
    '<button onClick={() => inputRef.current?.select()}>Select text</button>\n      <button onClick={() => inputRef.current?.focus()}>{labels[1]}</button>',
  ],
  memoization: ['.includes(query.trim()', '.startsWith(query.trim()'],
  context: ["value === 'light' ? 'dark' : 'light'", "value === 'light' ? 'dark' : value === 'dark' ? 'contrast' : 'light'"],
  'custom-hooks': ['n => n % 3 + 1', 'n => n % 5 + 1'],
  'rest-spread': ['points: previous.points + 1', "points: previous.points + 1, rank: previous.points >= 2 ? 'silver' : previous.rank"],
  tailwind: ["'bg-violet-800 text-white'", "'bg-emerald-800 text-white'"],
  'controlled-forms': ['<button type="submit">', '<button type="submit" disabled={!name.trim()}>'],
  'uncontrolled-forms': ["fields.get('fruit'))", "fields.get('fruit') + ' · ' + fields.get('color'))"],
  routes: ['<Link to="/books/2">{labels[2]}</Link>', '<Link to="/books/2">{labels[2]}</Link>\n        <Link to="/books/3">Book 3</Link>'],
  'nested-routes': ['<Link to="settings">{labels[2]}</Link>', '<Link to="settings">{labels[2]}</Link>\n        <Link to="help">Help</Link>'],
  'fetch-api': ['slice(0, 4)', 'slice(0, 6)'],
  'axios-api': ['<option value="2">2</option>', '<option value="2">2</option><option value="3">3</option>'],
  'redux-flow': ['unread: state.unread + 1', 'unread: state.unread + 2'],
  'toolkit-slices': ['const amount = 2', 'const amount = 5'],
  'redux-react': ['const items = useSelector(state => state.inbox.items)', 'const items = useSelector(state => state.inbox.items)\n  const unread = useSelector(state => state.inbox.items.length)'],
}

function getSolution(concept, code) {
  const updated = code.replace(...changes[concept])
  switch (concept) {
    case 'context':
      return updated.replace("  const dark = theme === 'dark'", "  if (theme === 'contrast') return <p style={{ background: '#000', color: '#fff', padding: 12 }}>High contrast</p>\n  const dark = theme === 'dark'")
    case 'uncontrolled-forms':
      return updated.replace('<button type="submit">', '<label>Favorite color <input name="color" required /></label>\n      <button type="submit">')
    case 'nested-routes':
      return updated.replace('<Route path="settings" element={<p>{labels[4]}</p>} />', '<Route path="settings" element={<p>{labels[4]}</p>} />\n          <Route path="help" element={<p>Choose a page from the dashboard.</p>} />')
    case 'redux-react':
      return updated.replace('{items.length}</p>', '{unread}</p>')
    default:
      return updated
  }
}

export function getLabExample(concept, labels, language, direction) {
  const code = codeByConcept[concept].trimEnd()
  const index = `import { createRoot } from 'react-dom/client'
import App from './App'
document.documentElement.lang = ${JSON.stringify(language)}
document.documentElement.dir = ${JSON.stringify(direction)}
createRoot(document.getElementById('root')).render(<App labels={${JSON.stringify(labels)}} />)`
  return {
    files: [{ name: 'App.jsx', code }],
    starter: { '/index.js': index, '/App.js': code },
    solution: getSolution(concept, code),
    dependencies: dependencies[concept],
    externalResources: concept === 'tailwind' ? ['https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4'] : undefined,
  }
}
