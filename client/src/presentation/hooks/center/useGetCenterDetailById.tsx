import { useRepository } from '@/di/RepositoriesProvider'

export const useGetCenterDetailById = (id: number, enabled?: boolean) => {
  const { centerRepository } = useRepository()
  const query = centerRepository.getCenterDetailById(id, { enabled })

  return { query }
}
