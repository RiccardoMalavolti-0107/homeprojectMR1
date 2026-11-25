import { useContext } from 'react'
import { SessionContext } from './authContext'

export function useSession() {
  return useContext(SessionContext)
}
