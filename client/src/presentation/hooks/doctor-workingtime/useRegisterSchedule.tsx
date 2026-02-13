import { useRepository } from '@/di/RepositoriesProvider'
import type { RegisterScheduleRequest } from '@/domain/model/DoctorWorkingTime'
import { toast } from 'react-toastify'

export const useRegisterSchedule = () => {
  const { doctorWorkingTimeRepository } = useRepository()
  const { mutate: registerSchedule, ...rest } = doctorWorkingTimeRepository.registerSchedule()

  return {
    registerSchedule: (request: RegisterScheduleRequest, onSuccess?: () => void) => {
      registerSchedule(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Lên lịch cho bác sĩ thành công')
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          toast.error(error.message || 'Lên lịch thất bại')
        }
      })
    },
    ...rest
  }
}
