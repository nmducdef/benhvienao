import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateTrainingCategoryRequest } from '@/domain/model/Training'
import { notification } from 'antd'

export const useCreateTrainingCategory = () => {
  const { trainingRepository } = useRepository()
  const { mutate: createCategory, ...rest } = trainingRepository.createCategory()

  return {
    createCategory: (request: CreateTrainingCategoryRequest, onSuccess?: () => void) => {
      createCategory(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Tạo danh mục huấn luyện thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Tạo thất bại.' })
        }
      })
    },
    ...rest
  }
}
