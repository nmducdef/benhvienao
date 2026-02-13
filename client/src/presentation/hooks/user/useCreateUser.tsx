import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateUserRequest } from '@/domain/model/User'
import { toast } from 'react-toastify'

export const useCreateUser = () => {
  const { userRepository } = useRepository()
  const { mutate: createUser, ...rest } = userRepository.createUser()

  return {
    createUser: (request: CreateUserRequest, onSuccess?: () => void) => {
      createUser(request, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Tạo mới người dùng thành công')
            onSuccess?.()
          }
        },

        onError: (error: any) => {
          toast.error(error.message || 'Tạo mới người dùng thất bại')
        }
      })
    },
    ...rest
  }
}
