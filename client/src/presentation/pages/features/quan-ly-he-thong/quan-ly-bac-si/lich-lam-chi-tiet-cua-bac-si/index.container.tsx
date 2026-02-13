import { useGetListScheduleByDoctor } from '@/presentation/hooks/doctor-workingtime/useGetListScheduleByDoctor'
import { useState } from 'react'
import LichLamChiTietCuaBacSiView from './index.view'

interface Props {
  open: boolean
  onClose: () => void
  doctorId?: number
  doctorName?: string
}

const LichLamChiTietCuaBacSiContainer = ({ open, onClose, doctorId, doctorName }: Props) => {
  const [draftFromDate, setDraftFromDate] = useState<string>()
  const [draftToDate, setDraftToDate] = useState<string>()

  const [fromDate, setFromDate] = useState<string>()
  const [toDate, setToDate] = useState<string>()

  const { query } = useGetListScheduleByDoctor(
    {
      doctorId: doctorId!,
      fromDate,
      toDate
    },
    !open || !doctorId
  )

  const handleSearch = () => {
    setFromDate(draftFromDate)
    setToDate(draftToDate)
  }

  return (
    <LichLamChiTietCuaBacSiView
      open={open}
      onClose={onClose}
      doctorName={doctorName}
      loading={query.isLoading}
      schedule={query.data?.results?.schedule}
      weekStart={query.data?.results?.weekStart}
      weekEnd={query.data?.results?.weekEnd}
      fromDate={draftFromDate}
      toDate={draftToDate}
      onChangeDate={(from, to) => {
        setDraftFromDate(from)
        setDraftToDate(to)
      }}
      onSearch={handleSearch}
    />
  )
}

export default LichLamChiTietCuaBacSiContainer
