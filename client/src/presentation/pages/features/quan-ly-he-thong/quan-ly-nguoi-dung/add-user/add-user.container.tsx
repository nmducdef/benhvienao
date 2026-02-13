import type { CreateUserRequest } from '@/domain/model/User'
import { useGetCenterDetailById } from '@/presentation/hooks/center/useGetCenterDetailById'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetSurveys } from '@/presentation/hooks/survey/useGetSurveys'
import { useCreateUser } from '@/presentation/hooks/user/useCreateUser'
import AddUserView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/add-user/add-user.view'
import { useState } from 'react'

interface Props {
  onRefetch?: () => void
}

const AddUserContainer = ({ onRefetch }: Props) => {
  const [open, setOpen] = useState(false)
  const [provinceCode, setProvinceCode] = useState<string | undefined>()
  const [selectedCenterId, setSelectedCenterId] = useState<number | undefined>()

  const { query: queryCenters } = useGetCenters({ page: 1, limit: 100 })
  const { createUser, isPending: isPendingCreate } = useCreateUser()
  const { query: provinceQuery } = useGetSurveys()
  const { query: districtQuery } = useGetSurveys(provinceCode, !!provinceCode)
  const { query: queryDetailCenter } = useGetCenterDetailById(selectedCenterId ?? 0, !!selectedCenterId)

  const handleOpenModal = () => {
    setOpen(true)
  }

  const handleCloseModal = () => {
    setOpen(false)
  }

  const handleSubmit = (values: CreateUserRequest) => {
    createUser(values, () => {
      setOpen(false)
      onRefetch?.()
    })
  }

  const handleCenterChange = (centerId: number | undefined) => {
    setSelectedCenterId(centerId)
  }

  return (
    <div>
      <AddUserView
        open={open}
        isPending={isPendingCreate}
        centers={queryCenters.data?.results?.data}
        centerDetail={queryDetailCenter.data?.results}
        onOpenModal={handleOpenModal}
        onCloseModal={handleCloseModal}
        onSubmit={handleSubmit}
        provinces={provinceQuery.data?.results || []}
        districts={districtQuery.data?.results || []}
        onProvinceChange={setProvinceCode}
        onCenterChange={handleCenterChange}
      />
    </div>
  )
}

export default AddUserContainer
