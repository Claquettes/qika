import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth'

const links = [
  { to: '/welcome', label: 'Accueil' },
  { to: '/dashboard', label: 'Tableau de bord' },
  { to: '/review', label: 'Réviser' },
  { to: '/dictionary', label: 'Dictionnaire' },
  { to: '/categories', label: 'Catégories' },
  { to: '/stats', label: 'Statistiques' },
]

export function AppLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const signOut = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <nav aria-label="Navigation principale">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to}>
            {link.label}
          </NavLink>
        ))}
        <button type="button" onClick={signOut}>
          Déconnexion
        </button>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
