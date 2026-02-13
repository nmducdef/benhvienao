import { useRepository } from '@/di/RepositoriesProvider'

export const useGetUserById = (id: number, enabled?: boolean) => {
  const { userRepository } = useRepository()
  const query = userRepository.getUserById(id, { enabled })

  return { query }
}
