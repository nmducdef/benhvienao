import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreatePatientDocumentRequest,
  GetDocumentByPatientParams,
  GetDocumentByPatientResponse,
  GetPatientWithDocumentsParmas,
  UploadFileToBatchRequest
} from '@/domain/model/PatientDocument'
import type { useDeleteApi, useGetApi } from '@/infrastructure/hooks/useApi'
import type { useMultipartApi } from '@/infrastructure/hooks/useMultipartApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface PatientDocumentRepository {
  getDocumentByPatient: (
    params?: GetDocumentByPatientParams,
    options?: QueryOptions<ResponseCommon<GetDocumentByPatientResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetDocumentByPatientResponse>>>

  getPatientWithDocuments: (
    params?: GetPatientWithDocumentsParmas,
    options?: QueryOptions<ResponseCommon<any>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<any>>>

  createPatientDocument: () => ReturnType<typeof useMultipartApi<CreatePatientDocumentRequest, ResponseCommon<any>>>

  addFileToBatch: (id: string) => ReturnType<typeof useMultipartApi<UploadFileToBatchRequest, ResponseCommon<any>>>

  deleteFile: (id: number) => ReturnType<typeof useDeleteApi<undefined, ResponseCommon<any>>>
}
