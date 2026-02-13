import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  GetListScheduleDoctorParams,
  ListScheduleDoctorResponse,
  RegisterScheduleRequest
} from '@/domain/model/DoctorWorkingTime'
import type { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface DoctorWorkingTimeRepository {
  getListScheduleByDoctor: (
    params?: GetListScheduleDoctorParams,
    options?: QueryOptions<ResponseCommon<ListScheduleDoctorResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<ListScheduleDoctorResponse>>>

  registerSchedule: () => ReturnType<typeof usePostApi<RegisterScheduleRequest, ResponseCommon<any>>>
}
