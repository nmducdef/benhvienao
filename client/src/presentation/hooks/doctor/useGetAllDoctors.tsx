import { useRepository } from '@/di/RepositoriesProvider'
import type { GetAllDoctorParams } from '@/domain/model/Doctor'

export const useGetAllDoctors = (params?: GetAllDoctorParams, enabled?: boolean) => {
  const { doctorRepository } = useRepository()
  const query = doctorRepository.getAllDoctors(params, { enabled })

  return { query }
}
