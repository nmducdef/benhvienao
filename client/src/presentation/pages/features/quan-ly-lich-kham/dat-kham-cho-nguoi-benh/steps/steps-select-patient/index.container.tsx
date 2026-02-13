// StepSelectPatientContainer.tsx
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetDetailPatientById } from '@/presentation/hooks/patient/useGetDetailPatientById'
import { useGetPatientByCenter } from '@/presentation/hooks/patient/useGetPatientByCenter'
import StepSelectPatientView from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-select-patient/index.view'
import { useState } from 'react'

const StepSelectPatientContainer = ({ onNext }: { onNext?: () => void }) => {
  const [selectedCenterId, setSelectedCenterId] = useState<number | undefined>(undefined)
  const [selectedPatientId, setSelectedPatientId] = useState<number | undefined>(undefined)

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryPatientByCenter } = useGetPatientByCenter(
    Number(selectedCenterId)!,
    undefined,
    !!selectedCenterId
  )
  const { query: queryDetailPatient } = useGetDetailPatientById(Number(selectedPatientId ?? 0), !!selectedPatientId)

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
    setSelectedPatientId(undefined)
  }

  const handlePatientChange = (patientId: number) => {
    setSelectedPatientId(patientId)
  }

  const handleNextExisting = () => {
    onNext?.()
  }

  const handleNextNew = () => {
    onNext?.()
  }

  return (
    <div>
      <StepSelectPatientView
        centerOptions={centerOptions}
        patientOptions={patientOptions}
        onCenterChange={handleCenterChange}
        onPatientChange={handlePatientChange}
        loadingCenters={queryCenters.isLoading}
        loadingPatients={queryPatientByCenter.isLoading}
        loadingPatientDetail={queryDetailPatient.isLoading}
        patientDetail={queryDetailPatient.data?.results}
        onNextExisting={handleNextExisting}
        onNextNew={handleNextNew}
      />
    </div>
  )
}

export default StepSelectPatientContainer
