import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IQuanLyBacSiContext = IContext<{
  refetchGetList?: boolean
}>

export const QuanLyBacSiContext = createContext<IQuanLyBacSiContext>({
  setContext: () => null
})

export const QuanLyBacSiContextProvider = ({ children }: IProvider<IQuanLyBacSiContext>) => {
  const [context, setContext] = useState<Omit<IQuanLyBacSiContext, 'setContext'>>({
    refetchGetList: false
  })

  return <QuanLyBacSiContext.Provider value={{ ...context, setContext }}>{children}</QuanLyBacSiContext.Provider>
}

export const useQuanLyBacSiContext = () => useContext(QuanLyBacSiContext)
