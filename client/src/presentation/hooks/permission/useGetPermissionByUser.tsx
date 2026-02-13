import { useRepository } from '@/di/RepositoriesProvider'

export const useGetPermissionByUser = (userId?: number, enabled?: boolean) => {
  const { permissionRepository } = useRepository()
  const query = permissionRepository.getPermissionByUser(userId, { enabled })

  return { query }
}
