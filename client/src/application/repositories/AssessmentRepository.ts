import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreateAssessmentCategoryRequest,
  CreateAssessmentSubcategoryRequest,
  GetAssessmentCategoryParams,
  GetAssessmentCategoryResponse,
  GetAssessmentSubCategoryParams,
  GetAssessmentSubCategoryResponse
} from '@/domain/model/Assessment'
import type { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface AssessmentCategory {
  getCategories: (
    params?: GetAssessmentCategoryParams,
    options?: QueryOptions<ResponseCommon<GetAssessmentCategoryResponse[]>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetAssessmentCategoryResponse[]>>>

  getSubCategories: (
    categoryId: number,
    params?: GetAssessmentSubCategoryParams,
    options?: QueryOptions<ResponseCommon<GetAssessmentSubCategoryResponse[]>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetAssessmentSubCategoryResponse[]>>>

  createAssessmentCategory: () => ReturnType<typeof usePostApi<CreateAssessmentCategoryRequest, ResponseCommon<any>>>

  createAssessmentSubCategory: () => ReturnType<
    typeof usePostApi<CreateAssessmentSubcategoryRequest, ResponseCommon<any>>
  >
}
