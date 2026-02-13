import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreateUserRequest,
  ProfileResponse,
  QueryUsers,
  UpdateUserRequest,
  UserByIdResponse,
  UsersResponse
} from '@/domain/model/User'
import type { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface UserRepository {
  getProfile: () => ReturnType<typeof useGetApi<ResponseCommon<ProfileResponse>>>

  getUsers: (
    params?: QueryUsers,
    options?: QueryOptions<ResponseCommon<UsersResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<UsersResponse>>>
  getUserById: (
    id: number,
    options?: QueryOptions<ResponseCommon<UserByIdResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<UserByIdResponse>>>

  createUser: () => ReturnType<typeof usePostApi<CreateUserRequest, ResponseCommon<any>>>

  udpateUser: (
    id: number,
    options?: QueryOptions<ResponseCommon<any>>
  ) => ReturnType<typeof usePutApi<UpdateUserRequest, ResponseCommon<any>>>

  deleteUser: (
    id: number,
    options?: QueryOptions<ResponseCommon<any>>
  ) => ReturnType<typeof useDeleteApi<null, ResponseCommon<any>>>
}
