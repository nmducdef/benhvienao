import { useRepository } from '@/di/RepositoriesProvider'
import type { UpdateCenterRequest } from '@/domain/model/Center'
import { notification } from 'antd'

export const useUpdateCenter = (id: number) => {
  const { centerRepository } = useRepository()
  const { mutate: updateCenter, ...rest } = centerRepository.updateCenter(id)

  return {
    updateCenter: (request: UpdateCenterRequest, onSuccess?: () => void) => {
      updateCenter(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Cập nhật trung tâm thành công' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Cập nhật trung tâm thất bại' })
        }
      })
    },
    ...rest
  }
}
