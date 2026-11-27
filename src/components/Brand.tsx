import { Link } from 'react-router'

export function Brand() {
  return <Link to="/#home" className="brand" aria-label="Ganesh Donawad, home">
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
    <span>GANESH<span className="brand-period">.</span></span>
  </Link>
}
