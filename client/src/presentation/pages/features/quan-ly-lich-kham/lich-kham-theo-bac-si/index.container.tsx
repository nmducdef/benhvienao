import { useGetAppointmentSlotByMonth } from '@/presentation/hooks/appointment/useGetAppointmentSlotByMonth'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetAllDoctors } from '@/presentation/hooks/doctor/useGetAllDoctors'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import LichKhamTheoBacSiView from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.view'

const LichKhamTheoBacSiContainer = () => {
  const [, { getParam }] = useQueryParams()

  const centerId = getParam('centerId')
  const keyword = getParam('keyword')
  const doctorId = getParam('doctorId')
  const monthParam = getParam('month')
  const yearParam = getParam('year')

  const today = new Date()
  const currentMonth = today.getMonth() + 1
  const currentYear = today.getFullYear()

  const month = monthParam ? Number(monthParam) : currentMonth
  const year = yearParam ? Number(yearParam) : currentYear

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryAllDoctors } = useGetAllDoctors({
    centerId: centerId ? Number(centerId) : undefined,
    keyword: keyword || ''
  })

  const { query: queryAppointmentSlots } = useGetAppointmentSlotByMonth(
    {
      doctorId: doctorId ? Number(doctorId) : 0,
      month: month,
      year: year
    },
    Number(doctorId) > 0
  )

  const centerOptions = queryCenters.data?.results.data.map((center) => ({
    value: center.CenterID,
    label: center.CenterName
  }))

  return (
    <LichKhamTheoBacSiView
      dataAppointmentSlot={queryAppointmentSlots.data?.results}
      centerOptions={centerOptions}
      doctorData={queryAllDoctors.data?.results}
    />
  )
}

export default LichKhamTheoBacSiContainer
