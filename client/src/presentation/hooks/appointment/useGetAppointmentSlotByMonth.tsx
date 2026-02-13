import { useRepository } from '@/di/RepositoriesProvider'
import type { GetAppointmentSlotByMonthParams } from '@/domain/model/Appointment'

export const useGetAppointmentSlotByMonth = (params?: GetAppointmentSlotByMonthParams, enabled?: boolean) => {
  const { appointmentRepository } = useRepository()
  const query = appointmentRepository.getAppointmentSlotByMonth(params, { enabled })

  return { query }
}
