import { AppointmentRepositoryImpl } from '@/infrastructure/repositories/AppointmentRepositoryImpl'
import { AssessmentRepositoryImpl } from '@/infrastructure/repositories/AssessmentRepositoryImpl'
import { AuthRepositoryImpl } from '@/infrastructure/repositories/AuthRepositoryImpl'
import { CenterRepositoryImpl } from '@/infrastructure/repositories/CenterRepositoryImpl'
import { DoctorRepositoryImpl } from '@/infrastructure/repositories/DoctorRepositoryImpl'
import { DoctorWorkingTimeRepositoryImpl } from '@/infrastructure/repositories/DoctorWorkingTimeRepositoryImpl'
import { PatientDocumentRepositoryImpl } from '@/infrastructure/repositories/PatientDocumentRepositoryImpl'
import { PatientRepositoryImpl } from '@/infrastructure/repositories/PatientRepositoryImpl'
import { PermissionRepositoryImpl } from '@/infrastructure/repositories/PermissionRepositoryImpl'
import { RoleRepositoryImpl } from '@/infrastructure/repositories/RoleRepositoryImpl'
import { SurveyRepositoryImpl } from '@/infrastructure/repositories/SurveyRepositoryImpl'
import { TrainingRepositoryImpl } from '@/infrastructure/repositories/TrainingRepositoryImpl'
import { UserRepositoryImpl } from '@/infrastructure/repositories/UserRepositoryImpl'
import { type ReactNode, createContext, useContext, useMemo } from 'react'

// 1. Định nghĩa interface cho repositories
export interface RepositoryContainer {
  authRepository: ReturnType<typeof AuthRepositoryImpl>
  centerRepository: ReturnType<typeof CenterRepositoryImpl>
  userRepository: ReturnType<typeof UserRepositoryImpl>
  permissionRepository: ReturnType<typeof PermissionRepositoryImpl>
  roleRepository: ReturnType<typeof RoleRepositoryImpl>
  patientRepository: ReturnType<typeof PatientRepositoryImpl>
  surveyRepository: ReturnType<typeof SurveyRepositoryImpl>
  patientDocumentRepository: ReturnType<typeof PatientDocumentRepositoryImpl>
  doctorRepository: ReturnType<typeof DoctorRepositoryImpl>
  doctorWorkingTimeRepository: ReturnType<typeof DoctorWorkingTimeRepositoryImpl>
  appointmentRepository: ReturnType<typeof AppointmentRepositoryImpl>
  assessmentRepository: ReturnType<typeof AssessmentRepositoryImpl>
  trainingRepository: ReturnType<typeof TrainingRepositoryImpl>
}

// 2. Tạo context với kiểu rõ ràng
const RepositoryContext = createContext<RepositoryContainer | undefined>(undefined)

// 3. Định nghĩa props cho Provider
interface RepositoryProviderProps {
  children: ReactNode
}

// 4. Triển khai Provider
export const RepositoryProvider = ({ children }: RepositoryProviderProps) => {
  const repositories = useMemo<RepositoryContainer>(
    () => ({
      authRepository: AuthRepositoryImpl(),
      centerRepository: CenterRepositoryImpl(),
      userRepository: UserRepositoryImpl(),
      permissionRepository: PermissionRepositoryImpl(),
      roleRepository: RoleRepositoryImpl(),
      patientRepository: PatientRepositoryImpl(),
      surveyRepository: SurveyRepositoryImpl(),
      patientDocumentRepository: PatientDocumentRepositoryImpl(),
      doctorRepository: DoctorRepositoryImpl(),
      doctorWorkingTimeRepository: DoctorWorkingTimeRepositoryImpl(),
      appointmentRepository: AppointmentRepositoryImpl(),
      assessmentRepository: AssessmentRepositoryImpl(),
      trainingRepository: TrainingRepositoryImpl()
    }),
    []
  )

  return <RepositoryContext.Provider value={repositories}>{children}</RepositoryContext.Provider>
}

// 5. Tạo custom hook
export const useRepository = (): RepositoryContainer => {
  const context = useContext(RepositoryContext)
  if (!context) {
    throw new Error('useRepository must be used within a RepositoryProvider')
  }
  return context
}
