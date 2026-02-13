import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IDanhMucDanhGiaContext = IContext<{
  selectCategoryId?: number
}>

export const DanhMucDanhGiaContext = createContext<IDanhMucDanhGiaContext>({
  setContext: () => null
})

export const DanhMucDanhGiaContextProvider = ({ children }: IProvider<IDanhMucDanhGiaContext>) => {
  const [context, setContext] = useState<Omit<IDanhMucDanhGiaContext, 'setContext'>>({})

  return <DanhMucDanhGiaContext.Provider value={{ ...context, setContext }}>{children}</DanhMucDanhGiaContext.Provider>
}

export const useDanhMucDanhGiaContext = () => useContext(DanhMucDanhGiaContext)
