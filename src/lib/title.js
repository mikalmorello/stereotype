import { useEffect } from 'react'

// Names the page in the browser tab, which screen readers read out first.
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Stereotype` : 'Stereotype'
  }, [title])
}
