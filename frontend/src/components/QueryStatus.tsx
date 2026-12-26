type Props = {
  query: { isLoading: boolean; isError: boolean; refetch: () => unknown }
}

export function QueryStatus({ query }: Props) {
  if (query.isLoading) return <p role="status">Chargement…</p>
  if (query.isError) {
    return (
      <p role="alert">
        Impossible de charger les données.{' '}
        <button type="button" onClick={() => void query.refetch()}>
          Réessayer
        </button>
      </p>
    )
  }
  return null
}
