import { useRepository } from '@/di/RepositoriesProvider'
import type { GetAssessmentSubCategoryParams } from '@/domain/model/Assessment'

export const useGetAssessmentSubCategory = (
  categoryId: number,
  params?: GetAssessmentSubCategoryParams,
  enabled?: boolean
) => {
  const { assessmentRepository } = useRepository()
  const query = assessmentRepository.getSubCategories(categoryId, params, { enabled })

  return { query }
}
