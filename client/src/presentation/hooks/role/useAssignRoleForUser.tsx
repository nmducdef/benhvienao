import { useRepository } from '@/di/RepositoriesProvider'
import type { AssignRoleForUserRequest } from '@/domain/model/Role'
import { toast } from 'react-toastify'

export const useAssignRoleForUser = () => {
  const { roleRepository } = useRepository()
  const { mutate: assignRoleForUser, ...rest } = roleRepository.assignRoleForUser()

  return {
    assignRoleForUser: (request: AssignRoleForUserRequest, onSuccess?: () => void) => {
      assignRoleForUser(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Cấp quyền thành công')
          }
          onSuccess?.()
        },

        onError: (error: any) => {
          toast.error(error.message || 'Cấp quyền lỗi')
        }
      })
    },
    ...rest
  }
}
