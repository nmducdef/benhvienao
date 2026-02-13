import { useRepository } from '@/di/RepositoriesProvider'
import type { GetListTrainingCategoryParams } from '@/domain/model/Training'

export const useGetListTrainingCategory = (params?: GetListTrainingCategoryParams, enabled?: boolean) => {
  const { trainingRepository } = useRepository()
  const query = trainingRepository.getList(params, { enabled })

  return { query }
}
