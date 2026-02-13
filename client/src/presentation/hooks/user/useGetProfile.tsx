import { useRepository } from '@/di/RepositoriesProvider'

export const useGetProfile = () => {
  const { userRepository } = useRepository()
  const query = userRepository.getProfile()

  return { query }
}
