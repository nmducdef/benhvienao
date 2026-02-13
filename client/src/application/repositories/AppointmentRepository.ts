import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreateAppointmentBookingRequest,
  GetAppointmentSlotByDoctorParams,
  GetAppointmentSlotByDoctorResponse,
  GetAppointmentSlotByMonthParams,
  GetAppointmentSlotByMonthResponse,
  GetDetailAppointmentSlotParams,
  GetDetailAppointmentSlotResponse
} from '@/domain/model/Appointment'
import type { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface AppointmentRepository {
  getAppointmentSlotByMonth: (
    params?: GetAppointmentSlotByMonthParams,
    options?: QueryOptions<ResponseCommon<GetAppointmentSlotByMonthResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetAppointmentSlotByMonthResponse>>>

  getDetailAppointmentSlot: (
    params?: GetDetailAppointmentSlotParams,
    options?: QueryOptions<ResponseCommon<GetDetailAppointmentSlotResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetDetailAppointmentSlotResponse>>>

  getAppoitmentSlotByDoctor: (
    params?: GetAppointmentSlotByDoctorParams,
    options?: QueryOptions<ResponseCommon<GetAppointmentSlotByDoctorResponse[]>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetAppointmentSlotByDoctorResponse[]>>>

  createAppointmentBooking: () => ReturnType<typeof usePostApi<CreateAppointmentBookingRequest, ResponseCommon<any>>>
}
