import { useRepository } from '@/di/RepositoriesProvider'
import { notification } from 'antd'

export const useDeletePatient = (id: number) => {
  const { patientRepository } = useRepository()
  const { mutate: deletePatient, ...rest } = patientRepository.deletePatient(id)

  return {
    deletePatient: (onSuccess?: () => void) => {
      deletePatient(undefined, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ title: 'Xóa bệnh nhân thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ title: error.message || 'Xóa bệnh nhân xảy ra lỗi.' })
        }
      })
    },
    ...rest
  }
}
