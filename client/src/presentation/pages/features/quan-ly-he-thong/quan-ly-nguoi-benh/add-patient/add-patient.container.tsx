import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useCreatePatient } from '@/presentation/hooks/patient/useCreatePatient'
import { useGetSurveys } from '@/presentation/hooks/survey/useGetSurveys'
import AddPatientView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/add-patient/add-patient.view'
import { useState } from 'react'

interface Props {
  onRefetch?: () => void
}

const AddPatientPage = ({ onRefetch }: Props) => {
  const [open, setOpen] = useState(false)
  const [provinceCode, setProvinceCode] = useState<string | undefined>()

  const { createPatient } = useCreatePatient()
  const { query: queryProvinces } = useGetSurveys()
  const { query: queryDistricts } = useGetSurveys(provinceCode, !!provinceCode)
  const { query: queryCenters } = useGetCenters({ limit: 99 })

  const provinceOptions = queryProvinces.data?.results.map((survey) => ({
    label: survey.Survey_Name,
    value: survey.Survey_ID,
    code: survey.Survey_Code
  }))

  const districtOptions = queryDistricts.data?.results.map((survey) => ({
    label: survey.Survey_Name,
    value: survey.Survey_ID
  }))

  const centerOptions = queryCenters.data?.results.data.map((center) => ({
    label: center.CenterName,
    value: center.CenterID
  }))

  const handleOpenModal = () => setOpen(true)

  const handleCloseModal = () => {
    setOpen(false)
    setProvinceCode(undefined)
  }

  const handleProvinceChange = (provinceId: number) => {
    const selectedProvince = queryProvinces.data?.results.find((survey) => survey.Survey_ID === provinceId)
    setProvinceCode(selectedProvince?.Survey_Code)
  }

  const handleSubmit = (values: any) => {
    createPatient(values, () => {
      onRefetch?.()
      setOpen(false)
    })
  }

  return (
    <AddPatientView
      open={open}
      isPending={false}
      provinceOptions={provinceOptions}
      districtOptions={districtOptions}
      centerOptions={centerOptions}
      onProvinceChange={handleProvinceChange}
      onOpenModal={handleOpenModal}
      onCloseModal={handleCloseModal}
      onSubmit={handleSubmit}
    />
  )
}

export default AddPatientPage
