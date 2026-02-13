import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { PatientDocumentRepository } from '@/application/repositories/PatientDocumentRepository'
import type {
  CreatePatientDocumentRequest,
  GetDocumentByPatientParams,
  GetDocumentByPatientResponse,
  GetPatientWithDocumentsParmas,
  UploadFileToBatchRequest
} from '@/domain/model/PatientDocument'
import { useDeleteApi, useGetApi } from '@/infrastructure/hooks/useApi'
import { useMultipartApi } from '@/infrastructure/hooks/useMultipartApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const PatientDocumentRepositoryImpl = (): PatientDocumentRepository => ({
  getDocumentByPatient: (
    params?: GetDocumentByPatientParams,
    options?: QueryOptions<ResponseCommon<GetDocumentByPatientResponse>>
  ) =>
    useGetApi<ResponseCommon<GetDocumentByPatientResponse>>({
      endpoint: Endpoint.PATIENT_DOCUMENT.GET_DOCUMENT_BY_PATIENT,
      queryParams: { ...params },
      options
    }),

  getPatientWithDocuments: (params?: GetPatientWithDocumentsParmas, options?: QueryOptions<ResponseCommon<any>>) =>
    useGetApi<ResponseCommon<any>>({
      endpoint: Endpoint.PATIENT_DOCUMENT.GET_PATIENT_WITH_DOCUMENTS,
      queryParams: { ...params },
      options
    }),

  createPatientDocument: () =>
    useMultipartApi<CreatePatientDocumentRequest, ResponseCommon<any>>({
      endpoint: Endpoint.PATIENT_DOCUMENT.CREATE_PATIENT_DOCUMENT,
      method: 'post'
    }),

  addFileToBatch: (id: string) =>
    useMultipartApi<UploadFileToBatchRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.PATIENT_DOCUMENT.ADD_FILE_TO_BATCH, { id }),
      method: 'post'
    }),

  deleteFile: (id: number) =>
    useDeleteApi<undefined, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.PATIENT_DOCUMENT.DELETE_FILE, { id })
    })
})
