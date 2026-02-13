import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IUserManageContext = IContext<{
  selectUserIdEdit?: number
  selectUserIdDelete?: number
}>

export const UserManageContext = createContext<IUserManageContext>({
  setContext: () => null
})

export const UserManageContextProvider = ({ children }: IProvider<IUserManageContext>) => {
  const [context, setContext] = useState<Omit<IUserManageContext, 'setContext'>>({})

  return <UserManageContext.Provider value={{ ...context, setContext }}>{children}</UserManageContext.Provider>
}

export const useUserManageContext = () => useContext(UserManageContext)
