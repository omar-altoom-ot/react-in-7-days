import { useState } from 'react'

function Badge({ children, ...attributes }) {
  return <button {...attributes}>{children}</button>
}
export default function App({ labels = ['Add point', 'Points', 'Bronze', 'Silver'] }) {
  const [profile, setProfile] = useState({ points: 0, rank: 'bronze' })
  const addPoint = () => setProfile(previous => ({ ...previous, points: previous.points + 1 }))
  return (
    <div>
      <Badge type="button" onClick={addPoint}>{labels[0]}</Badge>
      <p>{labels[1]}: {profile.points} · {profile.rank === 'bronze' ? labels[2] : labels[3]}</p>
    </div>
  )
}
