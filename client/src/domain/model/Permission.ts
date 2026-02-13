export type PermissionByUserResponse = FunctionByUser[]

export interface CommandByUser {
  commandId: number
  commandCode: string
  commandName: string
  hasPermission: boolean
}

export interface FunctionByUser {
  functionId: number
  functionCode: string
  functionName: string
  commands: CommandByUser[]
}
