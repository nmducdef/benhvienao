export interface RoleByUser {
  RoleID: number
  RoleCode: string
  RoleName: string
  CreatedAt: string
  UserRoleID: number
  UserID: number
  HasRole: boolean
}

export interface AssignRoleForUserRequest {
  userId: number
  roleIds: number[]
}
