import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../store/auth'

const navItems = [
  ['Welcome', '/welcome'],
  ['Train', '/review'],
  ['Casino', '/casino'],
  ['Dashboard', '/dashboard'],
  ['Dictionary', '/dictionary'],
  ['Add Word', '/words/new'],
  ['Categories', '/categories'],
  ['Stats', '/stats'],
]

export function AppLayout() {
  const { logout } = useAuth()
  return (
    <div className="mx-auto min-h-screen max-w-5xl p-4">
      <header className="mb-6 rounded-xl bg-white p-4 shadow">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Chinese Revision</h1>
          <button className="rounded bg-slate-800 px-3 py-1 text-white" onClick={logout}>
            Logout
          </button>
        </div>
        <nav className="flex gap-3 text-sm">
          {navItems.map(([label, href]) => (
            <Link key={href} to={href} className="rounded bg-slate-100 px-2 py-1">
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
