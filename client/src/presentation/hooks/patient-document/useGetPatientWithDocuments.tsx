import { useRepository } from '@/di/RepositoriesProvider'
import type { GetPatientWithDocumentsParmas } from '@/domain/model/PatientDocument'

export const useGetPatientWithDocuments = (params?: GetPatientWithDocumentsParmas, enabled?: boolean) => {
  const { patientDocumentRepository } = useRepository()
  const query = patientDocumentRepository.getPatientWithDocuments(params, { enabled })

  return { query }
}
