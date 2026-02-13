import { useRepository } from '@/di/RepositoriesProvider'
import { toast } from 'react-toastify'

export const useDeleteCategory = (id: number) => {
  const { trainingRepository } = useRepository()
  const { mutate: deleteCategory, ...rest } = trainingRepository.deleteCategory(id)

  return {
    deleteCategory: (onSuccess?: () => void) => {
      deleteCategory(undefined, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Xóa danh mục thành công.')
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          toast.error(error.message || 'Xóa danh mục thất bại.')
        }
      })
    },
    ...rest
  }
}
