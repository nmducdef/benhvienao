import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { DoctorWorkingTimeRepository } from '@/application/repositories/DoctorWorkingTimeRepository'
import type {
  GetListScheduleDoctorParams,
  ListScheduleDoctorResponse,
  RegisterScheduleRequest
} from '@/domain/model/DoctorWorkingTime'
import { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'

export const DoctorWorkingTimeRepositoryImpl = (): DoctorWorkingTimeRepository => ({
  getListScheduleByDoctor: (
    params?: GetListScheduleDoctorParams,
    options?: QueryOptions<ResponseCommon<ListScheduleDoctorResponse>>
  ) =>
    useGetApi<ResponseCommon<ListScheduleDoctorResponse>>({
      endpoint: Endpoint.DOCTOR_WORKINGTIME.GET_LIST_SCHEDULE,
      queryParams: { ...params },
      options
    }),

  registerSchedule: () =>
    usePostApi<RegisterScheduleRequest, ResponseCommon<any>>({
      endpoint: Endpoint.DOCTOR_WORKINGTIME.REGISTER_SCHEDULE
    })
})
