import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { PatientRepository } from '@/application/repositories/PatientRepository'
import type {
  CreatePatientRequest,
  DetailPatientByIdResponse,
  PatientByCenterParams,
  PatientByCenterResponse,
  PatientsResponse,
  QueryPatients,
  UpdatePatientRequest
} from '@/domain/model/Patient'
import { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const PatientRepositoryImpl = (): PatientRepository => ({
  getPatients: (params?: QueryPatients, options?: QueryOptions<ResponseCommon<PatientsResponse>>) =>
    useGetApi<ResponseCommon<PatientsResponse>>({
      endpoint: Endpoint.PATIENT.GET_LIST_PATIENTS,
      queryParams: { ...params },
      options
    }),

  getPatientByCenter: (
    id: number,
    params?: PatientByCenterParams,
    options?: QueryOptions<ResponseCommon<PatientByCenterResponse>>
  ) =>
    useGetApi<ResponseCommon<PatientByCenterResponse>>({
      endpoint: buildUrl(Endpoint.PATIENT.GET_LIST_BY_CENTER, { id }),
      queryParams: { ...params },
      options
    }),

  creataPatient: () =>
    usePostApi<CreatePatientRequest, ResponseCommon<any>>({
      endpoint: Endpoint.PATIENT.CREATE_PATIENT
    }),

  getDetailPatientById: (id: number, options?: QueryOptions<ResponseCommon<DetailPatientByIdResponse>>) =>
    useGetApi<ResponseCommon<DetailPatientByIdResponse>>({
      endpoint: buildUrl(Endpoint.PATIENT.GET_DETAIL_PATIENT_BY_ID, { id }),
      options
    }),

  updatePatientById: (id: number) =>
    usePutApi<UpdatePatientRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.PATIENT.UPDATE_PATIENT_BY_ID, { id })
    }),

  deletePatient: (id: number) =>
    useDeleteApi<undefined, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.PATIENT.DELETE_PATIENT, { id })
    })
})
