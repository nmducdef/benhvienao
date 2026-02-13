import { useRepository } from '@/di/RepositoriesProvider'
import type { UpdatePatientRequest } from '@/domain/model/Patient'
import { notification } from 'antd'

export const useUpdatePatientById = (id: number) => {
  const { patientRepository } = useRepository()
  const { mutate: updatePatient, ...rest } = patientRepository.updatePatientById(id)

  return {
    updatePatient: (request: UpdatePatientRequest, onSuccess?: () => void) => {
      updatePatient(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Cập nhật người bệnh thành công' })
            onSuccess?.()
          }
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Cập nhật người bệnh thất bại' })
        }
      })
    },
    ...rest
  }
}
