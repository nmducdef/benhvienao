import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateAssessmentSubcategoryRequest } from '@/domain/model/Assessment'
import { notification } from 'antd'

export const useCreateAssessmentSubCategory = () => {
  const { assessmentRepository } = useRepository()
  const { mutate: createSubCategory, ...rest } = assessmentRepository.createAssessmentSubCategory()

  return {
    createSubCategory: (request: CreateAssessmentSubcategoryRequest, onSuccess?: () => void) => {
      createSubCategory(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Tạo danh mục sub đánh giá thành công' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Tạo danh mục sub đánh giá thất bại' })
        }
      })
    },
    ...rest
  }
}
