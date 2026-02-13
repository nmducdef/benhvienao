import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { PermissionByUserResponse } from '@/domain/model/Permission'
import type { useGetApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface PermissionRepository {
  getPermissionByUser: (
    userId?: number,
    options?: QueryOptions<ResponseCommon<PermissionByUserResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<PermissionByUserResponse>>>
}
