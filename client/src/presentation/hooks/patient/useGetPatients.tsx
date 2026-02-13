import { useRepository } from '@/di/RepositoriesProvider'
import type { QueryPatients } from '@/domain/model/Patient'

export const useGetPatients = (params?: QueryPatients, enabled?: boolean) => {
    const { patientRepository } = useRepository()
    const query = patientRepository.getPatients(params, { enabled })

    return { query }
}
