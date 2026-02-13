import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { RoleRepository } from '@/application/repositories/RoleRepository'
import type { AssignRoleForUserRequest, RoleByUser } from '@/domain/model/Role'
import { useGetApi, usePostApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const RoleRepositoryImpl = (): RoleRepository => ({
  getRoleByUser: (userId: number, options?: QueryOptions<ResponseCommon<RoleByUser[]>>) =>
    useGetApi<ResponseCommon<RoleByUser[]>>({
      endpoint: buildUrl(Endpoint.ROLE.GET_ROLE_USER, { userId }),
      options
    }),

  assignRoleForUser: () =>
    usePostApi<AssignRoleForUserRequest, ResponseCommon<any>>({
      endpoint: Endpoint.ROLE.ASSIGN_ROLE_TO_USER
    })
})
