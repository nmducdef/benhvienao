import { useRepository } from '@/di/RepositoriesProvider'
import type { GetAssessmentCategoryParams } from '@/domain/model/Assessment'

export const useGetAssessmentCategory = (params?: GetAssessmentCategoryParams, enabled?: boolean) => {
  const { assessmentRepository } = useRepository()
  const query = assessmentRepository.getCategories(params, { enabled })

  return { query }
}
