import { useRepository } from '@/di/RepositoriesProvider'
import { notification } from 'antd'

export const useDeleteDoctor = (id: number) => {
  const { doctorRepository } = useRepository()
  const { mutate: deleteDoctor, ...rest } = doctorRepository.deleteDoctor(id)

  return {
    deleteDoctor: (onSuccess?: () => void) => {
      deleteDoctor(undefined, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Xóa thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Xóa thất bại.' })
        }
      })
    },
    ...rest
  }
}
