export const modules = [
  { id: 1, concepts: ['spa', 'building-blocks', 'setup'] },
  { id: 2, concepts: ['jsx', 'lists', 'virtual-dom'] },
  { id: 3, concepts: ['component-types', 'props', 'composition'] },
  { id: 4, concepts: ['state-vs-props', 'state-updates'] },
  { id: 5, concepts: ['state-effects', 'refs', 'memoization', 'context', 'custom-hooks', 'rest-spread', 'tailwind'] },
  { id: 6, concepts: ['controlled-forms', 'uncontrolled-forms'] },
  { id: 7, concepts: ['routes', 'nested-routes'] },
  { id: 8, concepts: ['fetch-api', 'axios-api'] },
  { id: 9, concepts: ['redux-flow'] },
  { id: 10, concepts: ['toolkit-slices', 'redux-react'] },
]

export const days = [
  { id: 1, modules: [1, 2], color: 'violet' },
  { id: 2, modules: [3, 4], color: 'sky' },
  { id: 3, modules: [5], color: 'mint' },
  { id: 4, modules: [6, 7], color: 'pink' },
  { id: 5, modules: [8], color: 'amber' },
  { id: 6, modules: [9, 10], color: 'sky' },
  { id: 7, modules: [], color: 'violet' },
]

export const availableModules = modules.filter(({ concepts }) => concepts.length)
export const moduleUrl = (id, concept) => '/module/' + id + (concept ? '/' + concept : '')
