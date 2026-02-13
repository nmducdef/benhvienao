import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateAssessmentCategoryRequest } from '@/domain/model/Assessment'
import { notification } from 'antd'

export const useCreateAssessmentCategory = () => {
  const { assessmentRepository } = useRepository()
  const { mutate: createCategory, ...rest } = assessmentRepository.createAssessmentCategory()

  return {
    createCategory: (request: CreateAssessmentCategoryRequest, onSuccess?: () => void) => {
      createCategory(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Tạo danh mục  đánh giá thành công' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Tạo danh mục  đánh giá thất bại' })
        }
      })
    },
    ...rest
  }
}
