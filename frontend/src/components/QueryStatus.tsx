import { t } from '../i18n'
type Props = {
  query: { isLoading: boolean; isError: boolean; data?: unknown; refetch: () => unknown }
  /** Number of placeholder rows shown while loading. */
  rows?: number
}

export function QueryStatus({ query, rows = 5 }: Props) {
  if (query.isLoading) {
    return (
      <div role="status" className="skeleton">
        <span className="sr-only">{t('Chargement…')}</span>
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="skeleton-row" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
    )
  }
  if (query.isError && query.data === undefined) {
    return (
      <div role="alert" className="load-error">
        <p>{t('Impossible de charger les données.')}</p>
        <button type="button" className="button" onClick={() => void query.refetch()}>
          {t('Réessayer')}
        </button>
      </div>
    )
  }
  return null
}
