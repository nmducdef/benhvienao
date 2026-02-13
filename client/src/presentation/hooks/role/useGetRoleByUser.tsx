import { useRepository } from '@/di/RepositoriesProvider'

export const useGetRoleByUser = (userId: number, enabled?: boolean) => {
  const { roleRepository } = useRepository()
  const query = roleRepository.getRoleByUser(userId, { enabled })

  return { query }
}
