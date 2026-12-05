import { useSyncExternalStore } from 'react'
import { configureStore } from '@reduxjs/toolkit'

const initialState = { unread: 0 }
function reducer(state = initialState, action) {
  if (action.type === 'inbox/received') return { unread: state.unread + 1 }
  if (action.type === 'inbox/cleared') return { unread: 0 }
  return state
}
const store = configureStore({ reducer, devTools: { name: 'Redux flow lab' } })
export default function App({ labels = ['Receive notification', 'Clear inbox', 'Unread'] }) {
  const { unread } = useSyncExternalStore(store.subscribe, store.getState)
  return (
    <div>
      <button onClick={() => store.dispatch({ type: 'inbox/received' })}>{labels[0]}</button>
      <button onClick={() => store.dispatch({ type: 'inbox/cleared' })}>{labels[1]}</button>
      <p aria-live="polite">{labels[2]}: {unread}</p>
    </div>
  )
}
