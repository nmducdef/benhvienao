import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type ICenterManageContext = IContext<{
  updateCenterStatus?: boolean
}>

export const CenterManageContext = createContext<ICenterManageContext>({
  setContext: () => null
})

export const CenterManageContextProvider = ({ children }: IProvider<ICenterManageContext>) => {
  const [context, setContext] = useState<Omit<ICenterManageContext, 'setContext'>>({
    updateCenterStatus: false
  })

  return <CenterManageContext.Provider value={{ ...context, setContext }}>{children}</CenterManageContext.Provider>
}

export const useCenterManageContext = () => useContext(CenterManageContext)
