import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type {
  CreateDoctorRequest,
  DetailDoctorResponse,
  GetAllDoctorParams,
  GetAllDoctorResponse,
  GetDoctorsByCenterParams,
  GetDoctorsByCenterResponse,
  GetDoctorsParams,
  GetDoctorsResponse,
  UpdateDoctorRequest
} from '@/domain/model/Doctor'
import type { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import type { QueryOptions } from '@/shared/types/react-query'

export interface DoctorRepository {
  getListDoctors: () => ReturnType<typeof usePostApi<GetDoctorsParams, ResponseCommon<GetDoctorsResponse[]>>>

  getDoctorsByCenter: (
    params?: GetDoctorsByCenterParams,
    options?: QueryOptions<ResponseCommon<GetDoctorsByCenterResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetDoctorsByCenterResponse>>>

  getAllDoctors: (
    params?: GetAllDoctorParams,
    options?: QueryOptions<ResponseCommon<GetAllDoctorResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<GetAllDoctorResponse>>>

  createDoctor: () => ReturnType<typeof usePostApi<CreateDoctorRequest, ResponseCommon<any>>>

  updateDoctor: (id: number) => ReturnType<typeof usePutApi<UpdateDoctorRequest, ResponseCommon<any>>>

  getDetailDoctor: (
    id: number,
    options?: QueryOptions<ResponseCommon<DetailDoctorResponse>>
  ) => ReturnType<typeof useGetApi<ResponseCommon<DetailDoctorResponse>>>

  deleteDoctor: (id: number) => ReturnType<typeof useDeleteApi<undefined, ResponseCommon<any>>>
}
