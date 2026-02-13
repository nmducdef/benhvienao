import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IHoSoBenhAnContext = IContext<{
  detailPatientDocument?: any
  refetch?: () => void
}>

export const HoSoBenhAnContext = createContext<IHoSoBenhAnContext>({
  setContext: () => null
})

export const HoSoBenhAnContextProvider = ({ children }: IProvider<IHoSoBenhAnContext>) => {
  const [context, setContext] = useState<Omit<IHoSoBenhAnContext, 'setContext'>>({})

  return <HoSoBenhAnContext.Provider value={{ ...context, setContext }}>{children}</HoSoBenhAnContext.Provider>
}

export const useHoSoBenhAnContext = () => useContext(HoSoBenhAnContext)
