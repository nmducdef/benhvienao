import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreatePatientRequest,
  DetailPatientByIdResponse,
  PatientByCenterParams,
  PatientByCenterResponse,
  PatientsResponse,
  QueryPatients,
  UpdatePatientRequest
} from '@/domain/model/Patient'
import type { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface PatientRepository {
  getPatients: (
    params?: QueryPatients,
    options?: QueryOptions<ResponseCommon<PatientsResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<PatientsResponse>>>

  getPatientByCenter: (
    id: number,
    params?: PatientByCenterParams,
    options?: QueryOptions<ResponseCommon<PatientByCenterResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<PatientByCenterResponse>>>

  creataPatient: () => ReturnType<typeof usePostApi<CreatePatientRequest, ResponseCommon<any>>>

  getDetailPatientById: (
    id: number,
    options?: QueryOptions<ResponseCommon<DetailPatientByIdResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<DetailPatientByIdResponse>>>

  updatePatientById: (id: number) => ReturnType<typeof usePutApi<UpdatePatientRequest, ResponseCommon<any>>>

  deletePatient: (id: number) => ReturnType<typeof useDeleteApi<undefined, ResponseCommon<any>>>
}
