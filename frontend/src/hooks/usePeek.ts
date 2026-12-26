import { useOutletContext } from 'react-router-dom'

/** Closes the side panel that hosts the current page. */
export const usePeek = () => useOutletContext<{ close: () => void }>()
