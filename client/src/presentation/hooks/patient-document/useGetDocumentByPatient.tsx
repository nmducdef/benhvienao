import { useRepository } from '@/di/RepositoriesProvider'
import type { GetDocumentByPatientParams } from '@/domain/model/PatientDocument'

export const useGetDocumentByPatient = (params?: GetDocumentByPatientParams, enabled?: boolean) => {
  const { patientDocumentRepository } = useRepository()
  const query = patientDocumentRepository.getDocumentByPatient(params, { enabled })

  return { query }
}
