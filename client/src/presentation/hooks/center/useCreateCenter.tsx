import { useRepository } from '@/di/RepositoriesProvider'
import type { CreateCenterRequest } from '@/domain/model/Center'
import { toast } from 'react-toastify'

export const useCreateCenter = () => {
  const { centerRepository } = useRepository()
  const { mutate: createCenter, ...rest } = centerRepository.createCenter()

  return {
    createCenter: (request: CreateCenterRequest, onSuccess?: () => void) => {
      createCenter(request, {
        onSuccess: (data) => {
          if (data.statusCode === 201) {
            toast.success('Tạo trung tâm thành công')
            onSuccess?.()
          }
        },

        onError: (error: any) => {
          toast.error(error?.message || 'Tạo trung tâm thất bại')
        }
      })
    },
    ...rest
  }
}
