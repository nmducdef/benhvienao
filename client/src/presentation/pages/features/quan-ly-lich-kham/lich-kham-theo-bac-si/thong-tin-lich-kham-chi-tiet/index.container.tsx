import { useGetDetailAppointmentSlot } from '@/presentation/hooks/appointment/useGetDetailAppointmentSlot'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import ThongTinLichSuKhamChiTietView from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/thong-tin-lich-kham-chi-tiet/index.view'
import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
}

const ThongTinLichSuKhamChiTietContainer = ({ open, onClose }: Props) => {
  const [, { getParam }] = useQueryParams()
  const slotId = getParam('slotId')

  const { query: queryDetailSlot } = useGetDetailAppointmentSlot({ slotId: Number(slotId) }, !slotId || !open)

  useEffect(() => {
    if (open && slotId) {
      queryDetailSlot.refetch()
    }
  }, [open, slotId])

  return (
    <ThongTinLichSuKhamChiTietView
      open={open}
      onClose={onClose}
      dataDetailSlot={queryDetailSlot.data?.results}
      loading={queryDetailSlot.isLoading}
    />
  )
}

export default ThongTinLichSuKhamChiTietContainer
