import { useRepository } from '@/di/RepositoriesProvider'
import type { GetListScheduleDoctorParams } from '@/domain/model/DoctorWorkingTime'

export const useGetListScheduleByDoctor = (params?: GetListScheduleDoctorParams, enabled?: boolean) => {
    const { doctorWorkingTimeRepository } = useRepository()
    const query = doctorWorkingTimeRepository.getListScheduleByDoctor(params, { enabled })

    return { query }
}
