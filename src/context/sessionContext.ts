import { createContext, useContext } from 'react'
import { SessionContextProps } from '../types/modal'


export const SessionContext = createContext<SessionContextProps | null>(null)

export const useSessionActions = () => {
  const context = useContext(SessionContext)

  if (!context) {
    throw new Error('SessionContext must be used within the session layout')
  }

  return context
}
