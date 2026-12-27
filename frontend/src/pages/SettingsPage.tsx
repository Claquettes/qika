import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Segmented, SwitchRow } from '../components/controls'
import { Icon } from '../components/Icon'
import { QueryStatus } from '../components/QueryStatus'
import { useMe } from '../hooks/useAccount'
import type { Me } from '../hooks/useAccount'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import { api } from '../services/api'
import { updateSettings, useSettings } from '../store/settings'
import type { Language, Theme } from '../store/settings'
import { useToast } from '../store/toast'

export function SettingsPage() {
  const isMobile = useIsMobile()
  const { language, theme, playAnswer } = useSettings()
  const meQ = useMe()

  return (
    <div className="page account settings">
      <header className="settings-head">
        {isMobile ? (
          <Link to="/account" className="icon-button" aria-label={t('Retour au compte')}>
            <Icon name="back" size={20} />
          </Link>
        ) : null}
        <h1>{t('Paramètres')}</h1>
      </header>
      {meQ.data ? <FirstName me={meQ.data} /> : <QueryStatus query={meQ} rows={1} />}
      <section>
        <h2>{t('Langue')}</h2>
        <Segmented
          label={t('Langue')}
          value={language}
          options={[
            { value: 'fr', label: 'Français' },
            { value: 'en', label: 'English' },
          ]}
          onChange={(value) => updateSettings({ language: value as Language })}
        />
        <p className="muted hint">
          {t('La langue change l’interface. Les traductions des mots restent en français.')}
        </p>
      </section>
      <section>
        <h2>{t('Thème')}</h2>
        <Segmented
          label={t('Thème')}
          value={theme}
          options={[
            { value: 'light', label: t('Clair') },
            { value: 'dark', label: t('Sombre') },
            { value: 'system', label: t('Système') },
          ]}
          onChange={(value) => updateSettings({ theme: value as Theme })}
        />
      </section>
      <section>
        <h2>{t('Son')}</h2>
        <SwitchRow
          label={t('Lire la réponse à voix haute')}
          checked={playAnswer}
          onChange={(checked) => updateSettings({ playAnswer: checked })}
        />
      </section>
    </div>
  )
}

function FirstName({ me }: { me: Me }) {
  const queryClient = useQueryClient()
  const toast = useToast()
  const saved = me.firstName ?? ''
  const [firstName, setFirstName] = useState(saved)
  const saveMut = useMutation({
    mutationFn: async () => (await api.patch<Me>('/users/me', { firstName: firstName.trim() })).data,
    onSuccess: (data) => {
      queryClient.setQueryData(['me'], data)
      setFirstName(data.firstName ?? '')
      toast(t('Prénom enregistré'))
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        saveMut.mutate()
      }}
    >
      <h2>
        <label htmlFor="first-name">{t('Prénom')}</label>
      </h2>
      <div className="field inline-field">
        <input
          id="first-name"
          autoComplete="given-name"
          placeholder={t('Ton prénom')}
          maxLength={40}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <button
          type="submit"
          className="button primary"
          disabled={saveMut.isPending || firstName.trim() === saved}
        >
          {t('Enregistrer')}
        </button>
      </div>
      {saveMut.isError ? (
        <p role="alert" className="error">
          {t('Le prénom n’a pas pu être enregistré.')}
        </p>
      ) : null}
    </form>
  )
}
