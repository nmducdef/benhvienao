import type { IContext, IProvider } from '@/shared/types/common'
import { createContext, useContext, useState } from 'react'

type IPatientManageContext = IContext<{
  updatePatient?: boolean
}>

export const PatientManageContext = createContext<IPatientManageContext>({
  setContext: () => null
})

export const PatientManageContextProvider = ({ children }: IProvider<IPatientManageContext>) => {
  const [context, setContext] = useState<Omit<IPatientManageContext, 'setContext'>>({
    updatePatient: false
  })

  return <PatientManageContext.Provider value={{ ...context, setContext }}>{children}</PatientManageContext.Provider>
}

export const usePatientManageContext = () => useContext(PatientManageContext)
