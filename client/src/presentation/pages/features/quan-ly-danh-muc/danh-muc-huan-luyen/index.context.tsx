import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IDanhMucHuanLuyenContext = IContext<{
  refetchGetList?: boolean
}>

export const DanhMucHuanLuyenContext = createContext<IDanhMucHuanLuyenContext>({
  setContext: () => null
})

export const DanhMucHuanLuyenContextProvider = ({ children }: IProvider<IDanhMucHuanLuyenContext>) => {
  const [context, setContext] = useState<Omit<IDanhMucHuanLuyenContext, 'setContext'>>({
    refetchGetList: false
  })

  return (
    <DanhMucHuanLuyenContext.Provider value={{ ...context, setContext }}>{children}</DanhMucHuanLuyenContext.Provider>
  )
}

export const useDanhMucHuanLuyenContext = () => useContext(DanhMucHuanLuyenContext)
