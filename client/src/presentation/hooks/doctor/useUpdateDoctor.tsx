import { useRepository } from '@/di/RepositoriesProvider'
import type { UpdateDoctorRequest } from '@/domain/model/Doctor'
import { notification } from 'antd'

export const useUpdateDoctor = (id: number) => {
  const { doctorRepository } = useRepository()
  const { mutate: updateDoctor, ...rest } = doctorRepository.updateDoctor(id)

  return {
    updateDoctor: (request: UpdateDoctorRequest, onSuccess?: () => void) => {
      updateDoctor(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Update bác sĩ thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Update thất bại.' })
        }
      })
    },
    ...rest
  }
}
