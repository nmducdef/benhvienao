import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IDatLichChoNguoiBenhContext = IContext<{
  dataStepSelectPatient?: any
  dataStepAppointmentSlot?: any
  currentStep?: number
  nextStep?: () => void
  prevStep?: () => void
  goToStep?: (step: number) => void
}>

export const DatLichChoNguoiBenhContext = createContext<IDatLichChoNguoiBenhContext>({
  setContext: () => null
})

export const DatLichChoNguoiBenhContextProvider = ({ children }: IProvider<IDatLichChoNguoiBenhContext>) => {
  const [context, setContext] = useState<Omit<IDatLichChoNguoiBenhContext, 'setContext'>>({})

  return (
    <DatLichChoNguoiBenhContext.Provider value={{ ...context, setContext }}>
      {children}
    </DatLichChoNguoiBenhContext.Provider>
  )
}

export const useDatLichChoNguoiBenhContext = () => useContext(DatLichChoNguoiBenhContext)
