import { Link } from "react-router"

const linkClass = "rounded-lg px-4 py-2 text-white hover:bg-rowlet-orange focus-visible:outline-2 focus-visible:outline-white"

export default function NavBar({ teamCount }) {
  return (
    <nav className="bg-rowlet-bark">
      <div className="mx-auto flex max-w-5xl justify-center gap-2 px-4 py-1 sm:px-6">
        <Link to="/" className={linkClass}>Roster</Link>
        <Link to="/team" className={linkClass}>Team ({teamCount})</Link>
      </div>
    </nav>
  )
}