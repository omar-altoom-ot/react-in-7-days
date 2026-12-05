import { Link, MemoryRouter, Outlet, Route, Routes } from 'react-router-dom'

function Dashboard({ labels }) {
  return (
    <div>
      <h4>{labels[0]}</h4>
      <nav aria-label={labels[0]}>
        <Link to=".">{labels[1]}</Link>
        <Link to="settings">{labels[2]}</Link>
      </nav>
      <Outlet />
    </div>
  )
}
export default function App({ labels = ['Dashboard', 'Overview', 'Settings', 'Here is your overview.', 'Here are your settings.'] }) {
  return (
    <MemoryRouter initialEntries={['/dashboard']}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard labels={labels} />}>
          <Route index element={<p>{labels[3]}</p>} />
          <Route path="settings" element={<p>{labels[4]}</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}
