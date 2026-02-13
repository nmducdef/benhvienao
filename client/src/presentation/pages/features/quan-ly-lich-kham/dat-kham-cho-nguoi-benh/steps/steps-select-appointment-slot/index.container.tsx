import { useState } from 'react'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetAllDoctors } from '@/presentation/hooks/doctor/useGetAllDoctors'
import StepSelectAppointmentSlotView from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-select-appointment-slot/index.view'
import { useGetAppointmentSlotByDoctor } from '@/presentation/hooks/appointment/useGetAppointmentSlotByDoctor'
import { useDatLichChoNguoiBenhContext } from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.context'
import dayjs from 'dayjs'

const StepSelectAppointmentSlotContainer = ({ onNext }: { onNext?: () => void }) => {
  const [centerId, setCenterId] = useState<number | undefined>(undefined)
  const [keyword, setKeyword] = useState<string>('')
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | undefined>(undefined)
  const [selectedWorkDate, setSelectedWorkDate] = useState<string>(dayjs().format('YYYY-MM-DD'))
  const [selectedSlotId, setSelectedSlotId] = useState<number | undefined>(undefined)

  const { setContext } = useDatLichChoNguoiBenhContext()

  const { query: queryAllDoctors } = useGetAllDoctors({ centerId, keyword })
  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryAppointmentSlots } = useGetAppointmentSlotByDoctor(
    {
      doctorId: Number(selectedDoctorId),
      workDate: selectedWorkDate
    },
    !!selectedDoctorId
  )

  const centerOptions = queryCenters.data?.results.data.map((center) => ({
    value: center.CenterID,
    label: center.CenterName
  }))

  const handleFilterChange = (values: { centerId?: number | undefined; keyword?: string }) => {
    if (values.centerId !== undefined) {
      setCenterId(values.centerId)
    }
    if (values.keyword !== undefined) {
      setKeyword(values.keyword)
    }
  }

  const handleDoctorSelect = (doctorId: number) => {
    setSelectedDoctorId(doctorId)
    setSelectedSlotId(undefined)
  }

  const handleDateSelect = (date: string) => {
    setSelectedWorkDate(date)
    setSelectedSlotId(undefined)
  }

  const handleSlotSelect = (slotId: number) => {
    setSelectedSlotId(slotId)
  }

  const handleNext = () => {
    const selectedDoctor = queryAllDoctors.data?.results.find((doc: any) => doc.doctorId === selectedDoctorId)
    const selectedSlot = queryAppointmentSlots.data?.results.find((slot: any) => slot.slotId === selectedSlotId)

    setContext((prev) => ({
      ...prev,
      dataStepAppointmentSlot: {
        doctorId: selectedDoctorId,
        doctorInfo: selectedDoctor,
        workDate: selectedWorkDate,
        slotId: selectedSlotId,
        slotInfo: selectedSlot
      }
    }))
    onNext?.()
  }

  return (
    <div>
      <StepSelectAppointmentSlotView
        centerOptions={centerOptions}
        doctors={queryAllDoctors.data?.results}
        appointmentSlots={queryAppointmentSlots.data?.results}
        selectedDoctorId={selectedDoctorId}
        selectedWorkDate={selectedWorkDate}
        selectedSlotId={selectedSlotId}
        onFilterChange={handleFilterChange}
        onDoctorSelect={handleDoctorSelect}
        onDateSelect={handleDateSelect}
        onSlotSelect={handleSlotSelect}
        onNext={handleNext}
        isLoadingDoctors={queryAllDoctors.isLoading}
        isLoadingSlots={queryAppointmentSlots.isLoading}
      />
    </div>
  )
}

export default StepSelectAppointmentSlotContainer
