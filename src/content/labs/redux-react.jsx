import { configureStore, createSlice, nanoid } from '@reduxjs/toolkit'
import { Provider, useDispatch, useSelector } from 'react-redux'

const inbox = createSlice({
  name: 'inbox',
  initialState: { items: [] },
  reducers: {
    received: {
      reducer(state, action) { state.items.push(action.payload) },
      prepare() { return { payload: { id: nanoid() } } },
    },
    cleared(state) { state.items = [] },
  },
})
const { received, cleared } = inbox.actions
const store = configureStore({ reducer: { inbox: inbox.reducer }, devTools: { name: 'React notification lab' } })

function Notifications({ labels }) {
  const items = useSelector(state => state.inbox.items)
  const dispatch = useDispatch()
  return (
    <div>
      <button onClick={() => dispatch(received())}>{labels[0]}</button>
      <button onClick={() => dispatch(cleared())}>{labels[1]}</button>
      <p aria-live="polite">{labels[2]}: {items.length}</p>
      <ul>{items.map((item, index) => <li key={item.id}>{labels[3]} {index + 1}</li>)}</ul>
    </div>
  )
}
export default function App({ labels = ['Add notification', 'Clear notifications', 'Unread', 'Notification'] }) {
  return <Provider store={store}><Notifications labels={labels} /></Provider>
}
