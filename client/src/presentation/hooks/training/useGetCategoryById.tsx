import { useRepository } from '@/di/RepositoriesProvider'

export const useGetCategoryById = (id: number, enabled?: boolean) => {
  const { trainingRepository } = useRepository()
  const query = trainingRepository.getCategoryById(id, { enabled })

  return { query }
}
