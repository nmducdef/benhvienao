import { useState } from 'react'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetDoctorByCenter } from '@/presentation/hooks/doctor/useGetDoctorByCenter'
import ThemLichKhamView from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/them-lich-kham/index.view'
import { useRegisterSchedule } from '@/presentation/hooks/doctor-workingtime/useRegisterSchedule'

const ThemLichKhamContainer = () => {
  const [centerId, setCenterId] = useState<number>()

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryDoctors } = useGetDoctorByCenter({ centerId: Number(centerId), limit: 999 }, !!centerId)
  const { registerSchedule, isPending: _isPendingRegister } = useRegisterSchedule()

  const centerOptions =
    queryCenters.data?.results.data.map((x) => ({
      value: x.CenterID,
      label: x.CenterName
    })) || []

  const doctorOptions =
    queryDoctors.data?.results.doctors.map((x) => ({
      value: x.doctorId,
      label: x.fullName
    })) || []

  const handleSubmit = (payloads: any[]) => {
    payloads.forEach((payload) => {
      registerSchedule(payload)
    })
  }

  return (
    <ThemLichKhamView
      centerOptions={centerOptions}
      doctorOptions={doctorOptions}
      onCenterChange={setCenterId}
      doctorLoading={queryDoctors.isLoading}
      onSubmit={handleSubmit}
    />
  )
}

export default ThemLichKhamContainer
