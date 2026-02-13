import { useRepository } from '@/di/RepositoriesProvider'
import type { GetDoctorsParams } from '@/domain/model/Doctor'
import type { ResponseCommon } from '@/application/dto/response/ResponseCommon'
import type { GetDoctorsResponse } from '@/domain/model/Doctor'
import { notification } from 'antd'

export const useGetDoctors = () => {
  const { doctorRepository } = useRepository()
  const { mutate: getListDoctors, ...rest } = doctorRepository.getListDoctors()

  return {
    getListDoctors: (request: GetDoctorsParams, onSuccess?: (data: ResponseCommon<GetDoctorsResponse[]>) => void) => {
      getListDoctors(request, {
        onSuccess: (data) => {
          if (data && onSuccess) {
            onSuccess(data)
          }
        },
        onError: (error: any) => {
          notification.success({ message: error.message || 'Lấy danh sách thất bại' })
        }
      })
    },
    ...rest
  }
}
