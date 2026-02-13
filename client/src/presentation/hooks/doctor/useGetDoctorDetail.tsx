import { useRepository } from '@/di/RepositoriesProvider'

export const useGetDoctorDetail = (id: number, enabled?: boolean) => {
  const { doctorRepository } = useRepository()
  const query = doctorRepository.getDetailDoctor(id, { enabled })

  return { query }
}
