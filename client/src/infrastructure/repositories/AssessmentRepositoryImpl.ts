import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { AssessmentCategory } from '@/application/repositories/AssessmentRepository'
import type {
  CreateAssessmentCategoryRequest,
  CreateAssessmentSubcategoryRequest,
  GetAssessmentCategoryParams,
  GetAssessmentCategoryResponse,
  GetAssessmentSubCategoryParams,
  GetAssessmentSubCategoryResponse
} from '@/domain/model/Assessment'
import { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const AssessmentRepositoryImpl = (): AssessmentCategory => ({
  getCategories: (
    params?: GetAssessmentCategoryParams,
    options?: QueryOptions<ResponseCommon<GetAssessmentCategoryResponse[]>>
  ) =>
    useGetApi<ResponseCommon<GetAssessmentCategoryResponse[]>>({
      endpoint: Endpoint.ASSESSMENT.GET_CATEGORIES,
      queryParams: { ...params },
      options
    }),

  getSubCategories: (
    categoryId: number,
    params?: GetAssessmentSubCategoryParams,
    options?: QueryOptions<ResponseCommon<GetAssessmentSubCategoryResponse[]>>
  ) =>
    useGetApi<ResponseCommon<GetAssessmentSubCategoryResponse[]>>({
      endpoint: buildUrl(Endpoint.ASSESSMENT.GET_SUBCATEGORIES, { categoryId }),
      queryParams: { ...params },
      options
    }),

  createAssessmentCategory: () =>
    usePostApi<CreateAssessmentCategoryRequest, ResponseCommon<any>>({
      endpoint: Endpoint.ASSESSMENT.CREATE_CATEGORY
    }),

  createAssessmentSubCategory: () =>
    usePostApi<CreateAssessmentSubcategoryRequest, ResponseCommon<any>>({
      endpoint: Endpoint.ASSESSMENT.CREATE_SUBCATEGORY
    })
})
