import { useRepository } from '@/di/RepositoriesProvider'
import type { CreatePatientDocumentRequest } from '@/domain/model/PatientDocument'
import { message } from 'antd'

export const useCreatePatientDocument = () => {
  const { patientDocumentRepository } = useRepository()
  const { mutate: createPatientDocument, ...rest } = patientDocumentRepository.createPatientDocument()

  return {
    createPatientDocument: (request: CreatePatientDocumentRequest, onSuccess?: () => void) => {
      createPatientDocument(request, {
        onSuccess: () => {
          message.success('Thêm hồ sơ bệnh án thành công!')
          onSuccess?.()
        },
        onError: (error) => {
          console.error('Error creating patient document:', error)
          message.error('Có lỗi xảy ra khi thêm hồ sơ bệnh án!')
        }
      })
    },
    ...rest
  }
}
