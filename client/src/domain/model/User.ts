import type { Meta } from '@/application/dto/response/ResponseCommon'

export interface ProfileResponse {
  UserID: number
  Username: string
  FullName: string
  Phone: string
  Email: string
  CenterID: number
  Status: string
}

export interface QueryUsers {
  page?: number
  limit?: number
  username?: string
  fullName?: string
  phone?: string
  status?: string
}

export interface User {
  UserID: number
  Username: string
  FullName: string
  Phone: string
  Email: string
  CenterID: number
  CenterName: string
  Status: string
  CreatedAt: string
  UpdatedAt: string
  WorkAddress: string
  WorkProvinceID: number
  WorkDistrictID: number
  WorkProvinceName: string
  WorkDistrictName: string
}

export interface UsersResponse {
  data: User[]
  meta: Meta
}

export interface CreateUserRequest {
  username: string
  password: string
  fullName?: string
  phone?: string
  email?: string
  centerId?: number
  workAddress?: string
  workProvinceId?: number
  workDistrictId?: number
}

export interface UpdateUserRequest {
  username?: string
  password?: string
  fullName?: string
  phone?: string
  email?: string
  centerId?: number
  status?: 'ACTIVE' | 'INACTIVE'
}

export type UserByIdResponse = User
