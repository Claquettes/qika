import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { QueryStatus } from '../components/QueryStatus'
import { useMe } from '../hooks/useAccount'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import { api } from '../services/api'
import { useAuth } from '../store/auth'
import { formatNumber, levelOf, plural } from '../utils/format'

export function AccountPage() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [confirming, setConfirming] = useState(false)
  const meQ = useMe()
  const me = meQ.data

  const leave = () => {
    logout()
    navigate('/login', { replace: true })
  }
  const deleteMut = useMutation({ mutationFn: () => api.delete('/users/me'), onSuccess: leave })

  const level = me ? levelOf(me.pointsTotal) : null

  return (
    <div className="page account">
      <header className="account-head">
        <h1>{t('Compte')}</h1>
        {/* Phones have no sidebar to hold this link. */}
        {isMobile ? (
          <Link to="/settings" className="icon-button" aria-label={t('Paramètres')}>
            <Icon name="sliders" size={22} />
          </Link>
        ) : null}
      </header>
      <QueryStatus query={meQ} rows={4} />
      {me && level ? (
        <>
          <p className="muted">{[me.firstName, me.email].filter(Boolean).join(' · ')}</p>
          <div className="level">
            <p>
              <b>{t('Niveau {n}', { n: level.level })}</b>
              <span>
                {t('{points} avant le niveau {n}', {
                  points: plural(level.remaining, 'point'),
                  n: level.level + 1,
                })}
              </span>
            </p>
            <div className="meter">
              <i style={{ '--value': level.progress }} />
            </div>
          </div>
          <dl className="facts">
            <dt>{t('Points')}</dt>
            <dd>{formatNumber(me.pointsTotal)}</dd>
            <dt>{t('Série en cours')}</dt>
            <dd>{plural(me.streakCurrent, 'jour')}</dd>
            <dt>{t('Meilleure série')}</dt>
            <dd>{plural(me.streakBest, 'jour')}</dd>
          </dl>
        </>
      ) : null}
      <Link to="/categories" className="account-row">
        <Icon name="tag" />
        {t('Catégories')}
        <Icon name="next" size={16} />
      </Link>
      <div className="account-actions">
        <button type="button" className="button" onClick={leave}>
          {t('Se déconnecter')}
        </button>
        <button type="button" className="button quiet-danger" onClick={() => setConfirming(true)}>
          {t('Supprimer mon compte')}
        </button>
      </div>
      <ConfirmDialog
        open={confirming}
        title={t('Supprimer ton compte ?')}
        body={t('Tes révisions et ton dictionnaire seront effacés définitivement.')}
        action={t('Supprimer')}
        danger
        pending={deleteMut.isPending}
        error={deleteMut.isError ? t('Échec de la suppression. Réessaie plus tard.') : null}
        onConfirm={() => deleteMut.mutate()}
        onClose={() => setConfirming(false)}
      />
    </div>
  )
}
