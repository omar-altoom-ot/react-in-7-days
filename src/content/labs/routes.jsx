import { Link, MemoryRouter, Route, Routes, useParams } from 'react-router-dom'

function Details({ label }) {
  const { bookId } = useParams()
  return <p>{label}: {bookId}</p>
}
export default function App({ labels = ['Catalog', 'Book 1', 'Book 2', 'Select a book.', 'Selected book'] }) {
  return (
    <MemoryRouter>
      <nav aria-label={labels[0]}>
        <Link to="/">{labels[0]}</Link>
        <Link to="/books/1">{labels[1]}</Link>
        <Link to="/books/2">{labels[2]}</Link>
      </nav>
      <Routes>
        <Route path="/" element={<p>{labels[3]}</p>} />
        <Route path="/books/:bookId" element={<Details label={labels[4]} />} />
      </Routes>
    </MemoryRouter>
  )
}
