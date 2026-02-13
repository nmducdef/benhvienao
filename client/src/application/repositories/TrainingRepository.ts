import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreateTrainingCategoryRequest,
  GetListTrainingCategoryParams,
  GetListTrainingCategoryResponse,
  UpdateTrainingCategoryRequest
} from '@/domain/model/Training'
import type { useDeleteApi, useGetApi, usePutApi } from '@/infrastructure/hooks/useApi'
import type { useMultipartApi } from '@/infrastructure/hooks/useMultipartApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface TrainingRepository {
  getList: (
    params?: GetListTrainingCategoryParams,
    options?: QueryOptions<ResponseCommon<GetListTrainingCategoryResponse[]>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetListTrainingCategoryResponse[]>>>

  createCategory: () => ReturnType<typeof useMultipartApi<CreateTrainingCategoryRequest, ResponseCommon<any>>>

  getCategoryById: (
    id: number,
    options?: QueryOptions<ResponseCommon<GetListTrainingCategoryResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetListTrainingCategoryResponse>>>

  updateCategoryById: (id: number) => ReturnType<typeof usePutApi<UpdateTrainingCategoryRequest, ResponseCommon<any>>>

  deleteCategory: (id: number) => ReturnType<typeof useDeleteApi<undefined, ResponseCommon<any>>>
}
