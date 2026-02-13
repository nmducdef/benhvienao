import { useRepository } from '@/di/RepositoriesProvider'
import type { GetDoctorsByCenterParams } from '@/domain/model/Doctor'

export const useGetDoctorByCenter = (params?: GetDoctorsByCenterParams, enabled?: boolean) => {
  const { doctorRepository } = useRepository()
  const query = doctorRepository.getDoctorsByCenter(params, {
    enabled: !!params?.centerId && (enabled ?? true)
  })

  return { query }
}
