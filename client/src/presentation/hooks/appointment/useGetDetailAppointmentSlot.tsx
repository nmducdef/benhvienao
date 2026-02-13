import { useRepository } from '@/di/RepositoriesProvider'
import type { GetDetailAppointmentSlotParams } from '@/domain/model/Appointment'

export const useGetDetailAppointmentSlot = (params?: GetDetailAppointmentSlotParams, enabled?: boolean) => {
  const { appointmentRepository } = useRepository()
  const query = appointmentRepository.getDetailAppointmentSlot(params, { enabled })

  return { query }
}
