import { useRepository } from '@/di/RepositoriesProvider'
import type { QueryUsers } from '@/domain/model/User'

export const useGetUsers = (params?: QueryUsers, enabled?: boolean) => {
  const { userRepository } = useRepository()
  const query = userRepository.getUsers(params, { enabled })

  return { query }
}
