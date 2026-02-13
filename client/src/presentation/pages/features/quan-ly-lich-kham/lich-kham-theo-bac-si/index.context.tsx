import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type ILichKhamTheoBacSiContext = IContext<{
  slotDetailByDoctor?: any
}>

export const LichKhamTheoBacSiContext = createContext<ILichKhamTheoBacSiContext>({
  setContext: () => null
})

export const LichKhamTheoBacSiContextProvider = ({ children }: IProvider<ILichKhamTheoBacSiContext>) => {
  const [context, setContext] = useState<Omit<ILichKhamTheoBacSiContext, 'setContext'>>({})

  return (
    <LichKhamTheoBacSiContext.Provider value={{ ...context, setContext }}>{children}</LichKhamTheoBacSiContext.Provider>
  )
}

export const useLichKhamTheoBacSiContext = () => useContext(LichKhamTheoBacSiContext)
