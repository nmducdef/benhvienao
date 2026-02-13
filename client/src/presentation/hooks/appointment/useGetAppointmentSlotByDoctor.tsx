import { useRepository } from '@/di/RepositoriesProvider'
import type { GetAppointmentSlotByDoctorParams } from '@/domain/model/Appointment'

export const useGetAppointmentSlotByDoctor = (params?: GetAppointmentSlotByDoctorParams, enabled?: boolean) => {
  const { appointmentRepository } = useRepository()
  const query = appointmentRepository.getAppoitmentSlotByDoctor(params, { enabled })

  return { query }
}
