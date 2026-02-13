import { useRepository } from '@/di/RepositoriesProvider'
import { toast } from 'react-toastify'

export const useDeleteUser = (id: number, enabled?: boolean) => {
  const { userRepository } = useRepository()
  const { mutate: deleteUser, ...rest } = userRepository.deleteUser(id, { enabled })

  return {
    deleteUser: (onSuccess?: () => void) => {
      deleteUser(null, {
        onSuccess: (data) => {
          if (data) {
            toast.success('Xóa người dùng thành công')
            onSuccess?.()
          }
        },
        onError: (error: any) => {
          toast.error(error.message || 'Xóa người dùng thất bại')
        }
      })
    },
    ...rest
  }
}
