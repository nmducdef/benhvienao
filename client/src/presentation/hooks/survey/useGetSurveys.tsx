import { useRepository } from '@/di/RepositoriesProvider'

export const useGetSurveys = (parentCode?: string, enabled?: boolean) => {
  const { surveyRepository } = useRepository()
  const query = surveyRepository.getSurveys(parentCode, { enabled })

  return { query }
}
