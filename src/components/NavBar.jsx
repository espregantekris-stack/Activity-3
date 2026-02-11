import { Link, NavLink } from 'react-router-dom'

function NavBar({ totalTasks }) {
  const navClass = ({ isActive }) =>
    `btn btn-sm ${isActive ? 'btn-primary' : 'btn-ghost'} rounded-full`

  return (
    <header className="sticky top-0 z-20 border-b border-base-300/80 bg-base-100/90 backdrop-blur">
      <nav className="navbar mx-auto max-w-6xl px-4 sm:px-6">
        <div className="navbar-start gap-2">
          <Link to="/" className="btn btn-ghost text-lg font-bold normal-case">
            Task App
          </Link>
          <span className="badge badge-outline">{totalTasks} saved</span>
        </div>
        <div className="navbar-end gap-2">
          <NavLink to="/" className={navClass} end>
            Home
          </NavLink>
          <NavLink to="/tasks" className={navClass}>
            All Tasks
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default NavBar
