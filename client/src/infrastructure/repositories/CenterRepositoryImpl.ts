import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { CenterRepository } from '@/application/repositories/CenterRepository'
import type {
  Center,
  CentersResponse,
  CreateCenterRequest,
  QueryCenters,
  UpdateCenterRequest
} from '@/domain/model/Center'
import { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const CenterRepositoryImpl = (): CenterRepository => ({
  getCenters: (params?: QueryCenters, options?: QueryOptions<ResponseCommon<CentersResponse>>) =>
    useGetApi<ResponseCommon<CentersResponse>>({
      endpoint: Endpoint.CENTER.GET_LIST_CENTERS,
      queryParams: { ...params },
      options
    }),

  getCenterDetailById: (id: number, options?: QueryOptions<ResponseCommon<Center>>) =>
    useGetApi<ResponseCommon<Center>>({
      endpoint: buildUrl(Endpoint.CENTER.GET_CENTER_DETAIL, { id }),
      options
    }),

  createCenter: () =>
    usePostApi<CreateCenterRequest, ResponseCommon<any>>({
      endpoint: Endpoint.CENTER.CREATE_CENTER
    }),

  updateCenter: (id: number) =>
    usePutApi<UpdateCenterRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.CENTER.UPDATE_CENTER, { id })
    }),

  deleteCenter: (id: number) =>
    useDeleteApi<undefined, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.CENTER.DELETE_CENTER, { id })
    })
})
