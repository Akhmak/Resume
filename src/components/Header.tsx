import { NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Home
        </NavLink>
        <NavLink
          to="/works"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Works
        </NavLink>
      </nav>
    </header>
  )
}
