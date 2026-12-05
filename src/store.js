import { configureStore, createSlice } from '@reduxjs/toolkit'

const storageKey = 'react-in-7-days-v1'
function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? undefined
  } catch {
    return undefined
  }
}

const saved = readSaved()
const preferences = createSlice({
  name: 'preferences',
  initialState: { theme: 'dark', language: 'en', ...saved?.preferences },
  reducers: {
    setLanguage: (state, { payload }) => { state.language = payload },
    toggleTheme: (state) => { state.theme = state.theme === 'dark' ? 'light' : 'dark' },
  },
})

const progress = createSlice({
  name: 'progress',
  initialState: { concepts: {}, quizzes: {}, tasks: {}, capstone: {}, last: null, ...saved?.progress },
  reducers: {
    visit: (state, { payload }) => { state.last = payload },
    toggleConcept: (state, { payload }) => { state.concepts[payload] = !state.concepts[payload] },
    answer: (state, { payload: { concept, question, choice, correct } }) => {
      state.quizzes[concept] ??= {}
      state.quizzes[concept][question] = { choice, correct }
    },
    resetQuiz: (state, { payload }) => { delete state.quizzes[payload] },
    toggleTask: (state, { payload: { module, item } }) => {
      state.tasks[module] ??= {}
      state.tasks[module][item] = !state.tasks[module][item]
    },
    toggleCapstone: (state, { payload }) => { state.capstone[payload] = !state.capstone[payload] },
  },
})

export const { setLanguage, toggleTheme } = preferences.actions
export const { visit, toggleConcept, answer, resetQuiz, toggleTask, toggleCapstone } = progress.actions
export const store = configureStore({ reducer: { preferences: preferences.reducer, progress: progress.reducer } })
store.subscribe(() => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(store.getState()))
  } catch {
    // The current session still works when storage is restricted.
  }
})
