import { useGetCenterDetailById } from '@/presentation/hooks/center/useGetCenterDetailById'
import { useUpdateCenter } from '@/presentation/hooks/center/useUpdateCenter'
import { useGetSurveys } from '@/presentation/hooks/survey/useGetSurveys'
import { useCenterManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.context'
import EditCenterView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/edit-center/index.view'
import { useMemo, useState } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  centerId?: number | null
}

const EditCenterContainer = ({ open, onClose, centerId }: Props) => {
  const { setContext } = useCenterManageContext()

  const [selectedProvinceCode, setSelectedProvinceCode] = useState<string | undefined>()

  const { query: queryDetailCenter } = useGetCenterDetailById(Number(centerId), open && !!centerId)
  const { query: queryProvinces } = useGetSurveys()
  const { updateCenter, isPending } = useUpdateCenter(Number(centerId))

  const provinceCode = useMemo(
    () => selectedProvinceCode ?? queryDetailCenter.data?.results?.ProvinceCode,
    [selectedProvinceCode, queryDetailCenter.data]
  )

  const { query: queryDistricts } = useGetSurveys(provinceCode, !!provinceCode)

  const handleSubmit = async (values: any) => {
    const payload = {
      centerName: values.CenterName,
      address: values.Address,
      phone: values.Phone,
      email: values.Email,
      provinceId: values.ProvinceID,
      districtId: values.DistrictID
    }

    updateCenter(payload, () => {
      setContext((prev) => ({ ...prev, updateCenterStatus: true }))
      onClose()
    })
  }

  return (
    <EditCenterView
      open={open}
      onClose={onClose}
      detailCenterData={queryDetailCenter.data?.results}
      provinces={queryProvinces.data?.results || []}
      districts={queryDistricts.data?.results || []}
      onProvinceChange={setSelectedProvinceCode}
      onSubmit={handleSubmit}
      confirmLoading={isPending}
    />
  )
}

export default EditCenterContainer
