import { useRepository } from '@/di/RepositoriesProvider'
import { notification } from 'antd'

export const useDeleteCenter = (id: number) => {
  const { centerRepository } = useRepository()
  const { mutate: deleteCenter, ...rest } = centerRepository.deleteCenter(id)

  return {
    deleteCenter: (onSuccess?: () => void) => {
      deleteCenter(undefined, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ title: 'Xóa trung tâm thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error(error.message || 'Xóa trung tâm thất bại.')
        }
      })
    },
    ...rest
  }
}
