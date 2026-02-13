import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { DoctorRepository } from '@/application/repositories/DoctorRepository'
import {
  type CreateDoctorRequest,
  type DetailDoctorResponse,
  type GetAllDoctorParams,
  type GetAllDoctorResponse,
  type GetDoctorsByCenterParams,
  type GetDoctorsByCenterResponse,
  type GetDoctorsParams,
  type GetDoctorsResponse,
  type UpdateDoctorRequest
} from '@/domain/model/Doctor'
import { useDeleteApi, useGetApi, usePostApi, usePutApi } from '@/infrastructure/hooks/useApi'
import { Endpoint } from '@/shared/endpoints'
import type { QueryOptions } from '@/shared/types/react-query'
import { buildUrl } from '@/shared/url'

export const DoctorRepositoryImpl = (): DoctorRepository => ({
  getListDoctors: () =>
    usePostApi<GetDoctorsParams, ResponseCommon<GetDoctorsResponse[]>>({
      endpoint: Endpoint.DOCTOR.GET_LIST
    }),

  getDoctorsByCenter: (
    params?: GetDoctorsByCenterParams,
    options?: QueryOptions<ResponseCommon<GetDoctorsByCenterResponse>>
  ) =>
    useGetApi<ResponseCommon<GetDoctorsByCenterResponse>>({
      endpoint: Endpoint.DOCTOR.GET_DOCTORS_BY_CENTER,
      queryParams: { ...params },
      options
    }),

  getAllDoctors: (params?: GetAllDoctorParams, options?: QueryOptions<ResponseCommon<GetAllDoctorResponse>>) =>
    useGetApi<ResponseCommon<GetAllDoctorResponse>>({
      endpoint: Endpoint.DOCTOR.GET_ALL,
      queryParams: { ...params },
      options
    }),

  createDoctor: () =>
    usePostApi<CreateDoctorRequest, ResponseCommon<any>>({
      endpoint: Endpoint.DOCTOR.CREATE_DOCTOR
    }),

  updateDoctor: (id: number) =>
    usePutApi<UpdateDoctorRequest, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.DOCTOR.UPDATE_DOCTOR, { id })
    }),

  getDetailDoctor: (id: number, options?: QueryOptions<ResponseCommon<DetailDoctorResponse>>) =>
    useGetApi<ResponseCommon<DetailDoctorResponse>>({
      endpoint: buildUrl(Endpoint.DOCTOR.GET_DETAIL_DOCTOR, { id }),
      options
    }),

  deleteDoctor: (id: number) =>
    useDeleteApi<undefined, ResponseCommon<any>>({
      endpoint: buildUrl(Endpoint.DOCTOR.DELETE_DOCTOR, { id })
    })
})
