import { useRepository } from '@/di/RepositoriesProvider'
import type { UpdateTrainingCategoryRequest } from '@/domain/model/Training'
import { toast } from 'react-toastify'

export const useUpdateTrainingCategory = (id: number) => {
  const { trainingRepository } = useRepository()
  const { mutate: updateCategory, ...rest } = trainingRepository.updateCategoryById(id)

  return {
    updateCategory: (request: UpdateTrainingCategoryRequest, onSuccess?: () => void) => {
      updateCategory(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Cập nhật thành công.')
          }
          onSuccess?.()
        },

        onError: (error: any) => {
          toast.error(error.message || 'Cập nhật thất bại.')
        }
      })
    },
    ...rest
  }
}
