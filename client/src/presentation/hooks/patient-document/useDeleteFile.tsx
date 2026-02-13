import { useRepository } from '@/di/RepositoriesProvider'
import { notification } from 'antd'

export const useDeleteFile = (id: number) => {
  const { patientDocumentRepository } = useRepository()
  const { mutate: deleteFile, ...rest } = patientDocumentRepository.deleteFile(id)

  return {
    deleteFile: (onSuccess?: () => void) => {
      deleteFile(undefined, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Xóa file thành công.' })
          }
          onSuccess?.()
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Xóa file thất bại.' })
        }
      })
    },
    ...rest
  }
}
