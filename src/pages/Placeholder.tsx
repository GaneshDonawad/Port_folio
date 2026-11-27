import { Link } from 'react-router'

export function NotFound() {
  return <section className="placeholder-page"><p className="mono">404 / UNMAPPED TERRITORY</p><h1>This path is still unexplored.</h1><p>Let’s get you back to something familiar.</p><Link to="/" className="button button-dark">Back to home</Link></section>
}
