import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateAppointmentBookingRequest } from '@/domain/model/Appointment'
import { notification } from 'antd'

export const useCreateAppointmentBooking = () => {
  const { appointmentRepository } = useRepository()
  const { mutate: createAppointmentBooking, ...rest } = appointmentRepository.createAppointmentBooking()

  return {
    createAppointmentBooking: (request: CreateAppointmentBookingRequest, onSuccess?: () => void) => {
      createAppointmentBooking(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Tạo lịch hẹn thành công!' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Tạo thất bại!' })
        }
      })
    },
    ...rest
  }
}
