import { useRepository } from '@/di/RepositoriesProvider'

export const useGetDetailPatientById = (id: number, enabled?: boolean) => {
  const { patientRepository } = useRepository()
  const query = patientRepository.getDetailPatientById(id, { enabled })

  return { query }
}
