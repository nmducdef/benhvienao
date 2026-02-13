import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { AssignRoleForUserRequest, RoleByUser } from '@/domain/model/Role'
import type { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface RoleRepository {
  getRoleByUser: (
    userId: number,
    options?: QueryOptions<ResponseCommon<RoleByUser[]>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<RoleByUser[]>>>
  assignRoleForUser: () => ReturnType<typeof usePostApi<AssignRoleForUserRequest, ResponseCommon<any>>>
}
