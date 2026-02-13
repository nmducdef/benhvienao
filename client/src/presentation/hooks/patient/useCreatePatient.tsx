import { useRepository } from '@/di/RepositoriesProvider'
import type { CreatePatientRequest } from '@/domain/model/Patient'
import { toast } from 'react-toastify'

export const useCreatePatient = () => {
  const { patientRepository } = useRepository()
  const { mutate: createPatient, ...rest } = patientRepository.creataPatient()

  return {
    createPatient: (request: CreatePatientRequest, onSuccess?: () => void) => {
      createPatient(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Thêm mới bệnh nhân thành công.')
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          toast.error(error.message || 'Thêm mới bệnh nhân thất bại.')
        }
      })
    },
    ...rest
  }
}
