import { useRepository } from '@/di/RepositoriesProvider'
import type { UpdateUserRequest } from '@/domain/model/User'
import { toast } from 'react-toastify'

export const useUpdateUser = (id: number, enabled?: boolean) => {
  const { userRepository } = useRepository()
  const { mutate: updateUser, ...rest } = userRepository.udpateUser(id, { enabled })

  return {
    updateUser: (request: UpdateUserRequest, onSuccess?: () => void) => {
      updateUser(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Cập nhật người dùng thành công')
            onSuccess?.()
          }
        },
        onError: (error: any) => {
          toast.error(error.message || 'Cập nhật thất bại')
        }
      })
    },
    ...rest
  }
}
