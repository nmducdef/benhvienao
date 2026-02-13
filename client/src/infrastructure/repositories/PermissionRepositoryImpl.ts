import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { PermissionRepository } from '@/application/repositories/PermissionRepository'
import type { PermissionByUserResponse } from '@/domain/model/Permission'
import { useGetApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'

export const PermissionRepositoryImpl = (): PermissionRepository => ({
  getPermissionByUser: (userId?: number, options?: QueryOptions<ResponseCommon<PermissionByUserResponse>>) =>
    useGetApi<ResponseCommon<PermissionByUserResponse>>({
      endpoint: Endpoint.PERMISSION.GET_PERMISSION_BY_USER,
      queryParams: { userId },
      options
    })
})
