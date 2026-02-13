import { useRepository } from '@/di/RepositoriesProvider'
import type { PatientByCenterParams } from '@/domain/model/Patient'

export const useGetPatientByCenter = (id: number, params?: PatientByCenterParams, enabled?: boolean) => {
  const { patientRepository } = useRepository()
  const query = patientRepository.getPatientByCenter(id, params, { enabled })

  return { query }
}
