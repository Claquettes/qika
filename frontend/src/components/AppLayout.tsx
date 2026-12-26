import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useDashboard, useMe } from '../hooks/useAccount'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import type { Text } from '../i18n'
import { levelOf } from '../utils/format'
import { Icon } from './Icon'
import type { IconName } from './Icon'
import { Logo } from './Logo'

type Item = { to: string; label: Text; icon: IconName; also?: string[] }

const sidebar: Item[] = [
  { to: '/welcome', label: 'Accueil', icon: 'home' },
  { to: '/review', label: 'Réviser', icon: 'cards' },
  { to: '/dictionary', label: 'Dictionnaire', icon: 'book', also: ['words'] },
  { to: '/categories', label: 'Catégories', icon: 'tag' },
  { to: '/stats', label: 'Statistiques', icon: 'chart' },
]

const tabs: Item[] = [
  { to: '/welcome', label: 'Accueil', icon: 'home' },
  { to: '/review', label: 'Réviser', icon: 'cards' },
  { to: '/dictionary', label: 'Mots', icon: 'book', also: ['words'] },
  { to: '/stats', label: 'Stats', icon: 'chart' },
  { to: '/account', label: 'Compte', icon: 'user', also: ['categories', 'settings'] },
]

export function AppLayout() {
  const isMobile = useIsMobile()
  const section = useLocation().pathname.split('/')[1]
  const page = section === 'words' ? 'dictionary' : section

  // Braces matter: recent browsers return a promise here, which React would take for a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  const link = ({ to, label, icon, also }: Item) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => (isActive || also?.includes(section) ? 'active' : '')}
    >
      <Icon name={icon} size={isMobile ? 22 : 18} />
      <span>{t(label)}</span>
      {!isMobile && to === '/review' ? <DueCount /> : null}
    </NavLink>
  )

  return (
    <div className="shell">
      {isMobile ? null : (
        <aside className="sidebar">
          <div className="brand">
            <Logo height={26} />
          </div>
          <nav aria-label={t('Navigation principale')}>{sidebar.map(link)}</nav>
          <NavLink to="/words/new" className="new-word">
            <Icon name="plus" />
            <span>{t('Nouveau mot')}</span>
          </NavLink>
          <div className="sidebar-foot">
            {link({ to: '/settings', label: 'Paramètres', icon: 'sliders' })}
            <AccountLink />
          </div>
        </aside>
      )}
      <main key={page} className="main">
        <Outlet />
      </main>
      {isMobile ? (
        <nav className="tabs" aria-label={t('Navigation principale')}>
          {tabs.map(link)}
        </nav>
      ) : null}
    </div>
  )
}

function DueCount() {
  const due = useDashboard().data?.wordsDueToday
  return due ? (
    <em aria-hidden="true" title={t('{n} à réviser', { n: due })}>
      {due}
    </em>
  ) : null
}

function AccountLink() {
  const me = useMe().data
  const name = me?.firstName || me?.email
  return (
    <NavLink to="/account" className="account-link" aria-label={t('Compte')}>
      <b aria-hidden="true">{name?.[0].toUpperCase()}</b>
      <span>{name ?? t('Compte')}</span>
      {me ? <em>{t('Niv. {n}', { n: levelOf(me.pointsTotal).level })}</em> : null}
    </NavLink>
  )
}
