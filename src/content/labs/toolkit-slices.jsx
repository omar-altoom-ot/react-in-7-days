import { useSyncExternalStore } from 'react'
import { configureStore, createSlice } from '@reduxjs/toolkit'

const points = createSlice({
  name: 'points',
  initialState: { total: 0 },
  reducers: {
    earned(state, action) { state.total += action.payload },
    reset(state) { state.total = 0 },
  },
})
const store = configureStore({ reducer: { points: points.reducer }, devTools: { name: 'Points slice lab' } })
const { earned, reset } = points.actions
const amount = 2
export default function App({ labels = ['Earn points', 'Reset points', 'Total points'] }) {
  const { points: { total } } = useSyncExternalStore(store.subscribe, store.getState)
  return (
    <div>
      <button onClick={() => store.dispatch(earned(amount))}>{labels[0]} (+{amount})</button>
      <button onClick={() => store.dispatch(reset())}>{labels[1]}</button>
      <p aria-live="polite">{labels[2]}: {total}</p>
    </div>
  )
}
