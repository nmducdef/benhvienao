import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IQuanLyPhanQuyenContext = IContext<{
  userId?: number
}>

export const QuanLyPhanQuyenContext = createContext<IQuanLyPhanQuyenContext>({
  setContext: () => null
})

export const QuanLyPhanQuyenContextProvider = ({ children }: IProvider<IQuanLyPhanQuyenContext>) => {
  const [context, setContext] = useState<Omit<IQuanLyPhanQuyenContext, 'setContext'>>({})

  return (
    <QuanLyPhanQuyenContext.Provider value={{ ...context, setContext }}>{children}</QuanLyPhanQuyenContext.Provider>
  )
}

export const useQuanLyPhanQuyenContext = () => useContext(QuanLyPhanQuyenContext)
