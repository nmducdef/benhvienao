import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { AppointmentRepository } from '@/application/repositories/AppointmentRepository'
import type {
  CreateAppointmentBookingRequest,
  GetAppointmentSlotByDoctorParams,
  GetAppointmentSlotByDoctorResponse,
  GetAppointmentSlotByMonthParams,
  GetAppointmentSlotByMonthResponse,
  GetDetailAppointmentSlotParams,
  GetDetailAppointmentSlotResponse
} from '@/domain/model/Appointment'
import { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'

export const AppointmentRepositoryImpl = (): AppointmentRepository => ({
  getAppointmentSlotByMonth: (
    params?: GetAppointmentSlotByMonthParams,
    options?: QueryOptions<ResponseCommon<GetAppointmentSlotByMonthResponse>>
  ) =>
    useGetApi<ResponseCommon<GetAppointmentSlotByMonthResponse>>({
      endpoint: Endpoint.APPOINTMENT.APPOINTMENT_SLOT.GET_SLOT_BY_MONTH,
      queryParams: { ...params },
      options
    }),

  getDetailAppointmentSlot: (
    params?: GetDetailAppointmentSlotParams,
    options?: QueryOptions<ResponseCommon<GetDetailAppointmentSlotResponse>>
  ) =>
    useGetApi<ResponseCommon<GetDetailAppointmentSlotResponse>>({
      endpoint: Endpoint.APPOINTMENT.APPOINTMENT_SLOT.GET_DETAIL_SLOT,
      queryParams: { ...params },
      options
    }),

  getAppoitmentSlotByDoctor: (
    params?: GetAppointmentSlotByDoctorParams,
    options?: QueryOptions<ResponseCommon<GetAppointmentSlotByDoctorResponse[]>>
  ) =>
    useGetApi<ResponseCommon<GetAppointmentSlotByDoctorResponse[]>>({
      endpoint: Endpoint.APPOINTMENT.APPOINTMENT_SLOT.GET_APPOINTMENT_SLOT,
      queryParams: { ...params },
      options
    }),

  createAppointmentBooking: () =>
    usePostApi<CreateAppointmentBookingRequest, ResponseCommon<any>>({
      endpoint: Endpoint.APPOINTMENT.APPOINTMENT_BOOKING
    })
})
