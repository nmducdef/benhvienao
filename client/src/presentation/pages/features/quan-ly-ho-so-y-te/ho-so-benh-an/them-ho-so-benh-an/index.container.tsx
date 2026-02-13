import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useCreatePatientDocument } from '@/presentation/hooks/patient-document/useCreatePatientDocument'
import { useGetPatientByCenter } from '@/presentation/hooks/patient/useGetPatientByCenter'
import { useHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.context'
import ThemHoSoBenhAnView, {
  type FormSubmitData
} from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/them-ho-so-benh-an/index.view'
import { useState } from 'react'

interface Props {
  open: boolean
  onClose: () => void
}

const ThemHoSoBenhAnContainer = ({ open, onClose }: Props) => {
  const [selectedCenterId, setSelectedCenterId] = useState<number | undefined>(undefined)

  const { refetch } = useHoSoBenhAnContext()

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryPatientByCenter } = useGetPatientByCenter(
    Number(selectedCenterId)!,
    undefined,
    !!selectedCenterId
  )
  const { createPatientDocument, isPending } = useCreatePatientDocument()

  const centerOptions = queryCenters.data?.results.data.map((center) => ({
    value: center.CenterID,
    label: center.CenterName
  }))

  const patientOptions = queryPatientByCenter.data?.results.data.map((patient) => ({
    value: patient.Patient_ID,
    label: patient.Patient_Name
  }))

  const handleCenterChange = (centerId: number) => {
    setSelectedCenterId(centerId)
  }

  const handleSubmit = (data: FormSubmitData) => {
    console.log(data)

    createPatientDocument(data as any, () => {
      refetch?.()
      onClose()
    })
  }

  return (
    <ThemHoSoBenhAnView
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      isPending={isPending}
      centerOptions={centerOptions}
      patientOptions={patientOptions}
      onCenterChange={handleCenterChange}
      loadingCenters={queryCenters.isLoading}
      loadingPatients={queryPatientByCenter.isLoading}
    />
  )
}

export default ThemHoSoBenhAnContainer
