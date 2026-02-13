import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateDoctorRequest } from '@/domain/model/Doctor'
import { notification } from 'antd'

export const useCreateDoctor = () => {
  const { doctorRepository } = useRepository()
  const { mutate: createDoctor, ...rest } = doctorRepository.createDoctor()

  return {
    createDoctor: (request: CreateDoctorRequest, onSuccess?: () => void) => {
      createDoctor(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Thêm mới bác sĩ thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Thêm bác sĩ thất bại.' })
        }
      })
    },
    ...rest
  }
}
