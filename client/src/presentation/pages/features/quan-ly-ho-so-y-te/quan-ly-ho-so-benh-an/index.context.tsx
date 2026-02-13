import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IQuanLyHoSoBenhAnContext = IContext<{
  refetchGetList?: boolean
}>

export const QuanLyHoSoBenhAnContext = createContext<IQuanLyHoSoBenhAnContext>({
  setContext: () => null
})

export const QuanLyHoSoBenhAnContextProvider = ({ children }: IProvider<IQuanLyHoSoBenhAnContext>) => {
  const [context, setContext] = useState<Omit<IQuanLyHoSoBenhAnContext, 'setContext'>>({
    refetchGetList: false
  })

  return (
    <QuanLyHoSoBenhAnContext.Provider value={{ ...context, setContext }}>{children}</QuanLyHoSoBenhAnContext.Provider>
  )
}

export const useQuanLyHoSoBenhAnContext = () => useContext(QuanLyHoSoBenhAnContext)
