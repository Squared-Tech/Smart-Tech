import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  defaultRepresentativeId,
  getRepresentative,
  isRepresentativeId,
  representatives,
  setActiveRepresentative,
} from '../data/site.js'

const STORAGE_KEY = 'smarttech-representative'

const RepresentativeContext = createContext(null)

const readStoredId = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isRepresentativeId(stored) ? stored : defaultRepresentativeId
  } catch {
    return defaultRepresentativeId
  }
}

export function RepresentativeProvider({ children }) {
  const [selectedId, setSelectedId] = useState(() => {
    const initial = readStoredId()
    setActiveRepresentative(initial)
    return initial
  })

  useEffect(() => {
    setActiveRepresentative(selectedId)
    try {
      window.localStorage.setItem(STORAGE_KEY, selectedId)
    } catch {
      // Storage can be unavailable in private browsing; the in-memory choice still works.
    }
  }, [selectedId])

  const value = useMemo(
    () => ({
      selectedId,
      rep: getRepresentative(selectedId),
      representatives,
      selectRep: (id) => {
        if (isRepresentativeId(id)) setSelectedId(id)
      },
    }),
    [selectedId],
  )

  return (
    <RepresentativeContext.Provider value={value}>{children}</RepresentativeContext.Provider>
  )
}

export function useRepresentative() {
  const context = useContext(RepresentativeContext)
  if (!context) {
    throw new Error('useRepresentative must be used inside RepresentativeProvider')
  }
  return context
}
