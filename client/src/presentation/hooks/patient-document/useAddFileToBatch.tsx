import { useRepository } from '@/di/RepositoriesProvider'
import type { UploadFileToBatchRequest } from '@/domain/model/PatientDocument'
import { notification } from 'antd'

export const useAddFileToBatch = (id: string) => {
  const { patientDocumentRepository } = useRepository()
  const { mutate: addFile, ...rest } = patientDocumentRepository.addFileToBatch(id)

  return {
    addFile: (request: UploadFileToBatchRequest, onSuccess?: () => void) => {
      addFile(request, {
        onSuccess: (data) => {
          if (data) {
            notification.success({ message: 'Thêm file thành công.' })
            onSuccess?.()
          }
        },
        onError: (error: any) => {
          notification.error({ message: error.message || 'Thêm file thất bại.' })
        }
      })
    },
    ...rest
  }
}
