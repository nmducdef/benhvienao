import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { SurveyRepository } from '@/application/repositories/SurveyRepository'
import type { SurveyResponse } from '@/domain/model/Survey'
import { useGetApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'

export const SurveyRepositoryImpl = (): SurveyRepository => ({
  getSurveys: (parentCode?: string, options?: QueryOptions<ResponseCommon<SurveyResponse>>) =>
    useGetApi<ResponseCommon<SurveyResponse>>({
      endpoint: Endpoint.SURVEY.GET_LIST,
      queryParams: { parentCode },
      options
    })
})
