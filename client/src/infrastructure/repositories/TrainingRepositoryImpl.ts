import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { TrainingRepository } from '@/application/repositories/TrainingRepository'
import type {
  CreateTrainingCategoryRequest,
  GetListTrainingCategoryParams,
  GetListTrainingCategoryResponse,
  UpdateTrainingCategoryRequest
} from '@/domain/model/Training'
import { useDeleteApi, useGetApi, usePutApi } from '@/infrastructure/hooks/useApi'
import { useMultipartApi } from '@/infrastructure/hooks/useMultipartApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const TrainingRepositoryImpl = (): TrainingRepository => ({
  getList: (
    params?: GetListTrainingCategoryParams,
    options?: QueryOptions<ResponseCommon<GetListTrainingCategoryResponse[]>>
  ) =>
    useGetApi<ResponseCommon<GetListTrainingCategoryResponse[]>>({
      endpoint: Endpoint.TRAINING.GET_LIST,
      queryParams: { ...params },
      options
    }),

  createCategory: () =>
    useMultipartApi<CreateTrainingCategoryRequest, ResponseCommon<any>>({
      endpoint: Endpoint.TRAINING.CREATE,
      method: 'post'
    }),

  getCategoryById: (id: number, options?: QueryOptions<ResponseCommon<GetListTrainingCategoryResponse>>) =>
    useGetApi<ResponseCommon<GetListTrainingCategoryResponse>>({
      endpoint: buildUrl(Endpoint.TRAINING.GET_BY_ID, { id }),
      options
    }),

  updateCategoryById: (id: number) =>
    usePutApi<UpdateTrainingCategoryRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.TRAINING.UPDATE, { id })
    }),

  deleteCategory: (id: number) =>
    useDeleteApi<undefined, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.TRAINING.DELETE, { id })
    })
})
