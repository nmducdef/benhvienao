import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { SurveyResponse } from '@/domain/model/Survey'
import type { useGetApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface SurveyRepository {
  getSurveys: (
    parentCode?: string,
    options?: QueryOptions<ResponseCommon<SurveyResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<SurveyResponse>>>
}
