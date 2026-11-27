import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="foundation-section" id="main-content" tabIndex="-1">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <Link className="button" to="/">Return home</Link>
    </main>
  )
}

export default NotFound
