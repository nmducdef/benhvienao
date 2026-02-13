import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetDetailPatientById } from '@/presentation/hooks/patient/useGetDetailPatientById'
import { useUpdatePatientById } from '@/presentation/hooks/patient/useUpdatePatientById'
import { useGetSurveys } from '@/presentation/hooks/survey/useGetSurveys'
import DetailNguoiBenhView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/detail-nguoi-benh/index.view'
import { usePatientManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manager.context'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  patientRecord?: any
}

const DetailNguoiBenhContainer = (props: Props) => {
  const [selectedProvinceCode, setSelectedProvinceCode] = useState<string | undefined>()
  const { setContext } = usePatientManageContext()

  const { query: queryDetailPatient } = useGetDetailPatientById(
    Number(props.patientRecord?.Patient_ID),
    props.open || !!props.patientRecord?.Patient_ID
  )
  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryProvinces } = useGetSurveys()
  const { updatePatient, isPending } = useUpdatePatientById(Number(props.patientRecord?.Patient_ID))

  const provinceCode = useMemo(
    () => selectedProvinceCode ?? queryDetailPatient.data?.results?.ProvinceCode,
    [selectedProvinceCode, queryDetailPatient.data]
  )
  const { query: queryDistricts } = useGetSurveys(provinceCode, !!provinceCode)

  const centerOptions = queryCenters.data?.results.data.map((x) => ({
    value: x.CenterID,
    label: x.CenterName
  }))

  const provinceOptions = queryProvinces.data?.results.map((x) => ({
    value: x.Survey_ID,
    label: x.Survey_Name
  }))

  const districtOptions = queryDistricts.data?.results.map((x) => ({
    value: x.Survey_ID,
    label: x.Survey_Name
  }))

  const handleProvinceChange = (provinceId: number) => {
    const province = queryProvinces.data?.results.find((x) => x.Survey_ID === provinceId)
    setSelectedProvinceCode(province?.Survey_Code)
  }

  const handleSubmit = async (values: any) => {
    const payload = {
      ...values,
      DOB: values.DOB ? dayjs(values.DOB).format('YYYY-MM-DD') : undefined
    }

    updatePatient(payload, () => {
      setContext((prev) => ({ ...prev, updatePatient: true }))
      props.onClose()
    })
  }

  return (
    <DetailNguoiBenhView
      open={props.open}
      onClose={props.onClose}
      detailPatientData={queryDetailPatient.data?.results}
      detailPatientLoading={queryDetailPatient.isLoading}
      centerOptions={centerOptions}
      provinceOptions={provinceOptions}
      districtOptions={districtOptions}
      onProvinceChange={handleProvinceChange}
      onSubmit={handleSubmit}
      isPendingUpdate={isPending}
    />
  )
}

export default DetailNguoiBenhContainer
