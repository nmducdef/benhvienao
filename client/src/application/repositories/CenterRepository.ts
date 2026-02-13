import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  Center,
  CentersResponse,
  CreateCenterRequest,
  QueryCenters,
  UpdateCenterRequest
} from '@/domain/model/Center'
import type { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface CenterRepository {
  getCenters: (
    params?: QueryCenters,
    options?: QueryOptions<ResponseCommon<CentersResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<CentersResponse>>>

  getCenterDetailById: (
    id: number,
    options?: QueryOptions<ResponseCommon<Center>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<Center>>>

  createCenter: () => ReturnType<typeof usePostApi<CreateCenterRequest, ResponseCommon<any>>>

  updateCenter: (id: number) => ReturnType<typeof usePutApi<UpdateCenterRequest, ResponseCommon<any>>>

  deleteCenter: (id: number) => ReturnType<typeof useDeleteApi<undefined, ResponseCommon<any>>>
}
