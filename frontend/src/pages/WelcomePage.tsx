import { useMutation, useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { QueryStatus } from '../components/QueryStatus'
import { api } from '../services/api'
import { useAuth } from '../store/auth'

type Me = { email: string; pointsTotal: number; streakCurrent: number; streakBest: number }

const POINTS_PER_LEVEL = 200

export function WelcomePage() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const meQ = useQuery({
    queryKey: ['me'],
    queryFn: async () => (await api.get<Me>('/users/me')).data,
  })

  const deleteMut = useMutation({
    mutationFn: () => api.delete('/users/me'),
    onSuccess: () => {
      logout()
      navigate('/login', { replace: true })
    },
  })

  const me = meQ.data

  return (
    <>
      <h1>Accueil</h1>
      <QueryStatus query={meQ} />
      {me ? (
        <>
          <p>Connecté avec {me.email}</p>
          <p>
            Niveau {Math.floor(me.pointsTotal / POINTS_PER_LEVEL) + 1} · {me.pointsTotal} points ·
            prochain niveau dans {POINTS_PER_LEVEL - (me.pointsTotal % POINTS_PER_LEVEL)} points
          </p>
          <p>
            Série : {me.streakCurrent} j (record : {me.streakBest} j)
          </p>
        </>
      ) : null}
      <ul>
        <li>
          <Link to="/review">Commencer la révision</Link>
        </li>
        <li>
          <Link to="/words/new">Ajouter des mots</Link>
        </li>
      </ul>
      <h2>Compte</h2>
      <button
        type="button"
        disabled={deleteMut.isPending}
        onClick={() => {
          if (
            window.confirm(
              'Supprimer définitivement ton compte ? Tes révisions et ton dictionnaire seront effacés.',
            )
          ) {
            deleteMut.mutate()
          }
        }}
      >
        Supprimer mon compte
      </button>
      {deleteMut.isError ? <p role="alert">Échec de la suppression. Réessaie plus tard.</p> : null}
    </>
  )
}
