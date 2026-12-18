import { createContext, useContext } from 'react'
import type { SessionHomeProps } from '@/src/types/session'

export const SessionHomeContext = createContext<SessionHomeProps | null>(null)

export const useSessionHomeActions = () => {
  const context = useContext(SessionHomeContext)

  if (!context) {
    throw new Error('SessionHomeContext must be used within the session layout')
  }

  return context
}
