import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { UserRepository } from '@/application/repositories/UserRepository'
import type {
  CreateUserRequest,
  ProfileResponse,
  QueryUsers,
  UpdateUserRequest,
  UserByIdResponse,
  UsersResponse
} from '@/domain/model/User'
import { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const UserRepositoryImpl = (): UserRepository => ({
  getProfile: () =>
    useGetApi<ResponseCommon<ProfileResponse>>({
      endpoint: Endpoint.USER.GET_PROFILE
    }),

  getUsers: (params?: QueryUsers, options?: QueryOptions<ResponseCommon<UsersResponse>>) =>
    useGetApi<ResponseCommon<UsersResponse>>({
      endpoint: Endpoint.USER.GET_LIST_USERS,
      queryParams: { ...params },
      options
    }),

  getUserById: (id: number, options?: QueryOptions<ResponseCommon<UserByIdResponse>>) =>
    useGetApi<ResponseCommon<UserByIdResponse>>({
      endpoint: buildUrl(Endpoint.USER.GET_USER_BYID, { id }),
      options
    }),

  createUser: () =>
    usePostApi<CreateUserRequest, ResponseCommon<any>>({
      endpoint: Endpoint.USER.CREATE_USER
    }),

  udpateUser: (id: number, options?: QueryOptions<ResponseCommon<any>>) =>
    usePutApi<UpdateUserRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.USER.UPDATE_USER, { id }),
      options
    }),

  deleteUser: (id: number, options?: QueryOptions<ResponseCommon<any>>) =>
    useDeleteApi<null, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.USER.DELETE_USER, { id }),
      options
    })
})
