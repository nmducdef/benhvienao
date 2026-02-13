import type { CreateCenterRequest } from '@/domain/model/Center'
import { useCreateCenter } from '@/presentation/hooks/center/useCreateCenter'
import { useGetSurveys } from '@/presentation/hooks/survey/useGetSurveys'
import AddCenterView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/add-center/add-center.view'
import { useState } from 'react'

interface Props {
  onRefetch?: () => void
}

const AddCenterContainer = ({ onRefetch }: Props) => {
  const [open, setOpen] = useState(false)
  const [provinceCode, setProvinceCode] = useState<string | undefined>()

  const { createCenter, isPending: isPendingCreate } = useCreateCenter()
  const { query: provinceQuery } = useGetSurveys()
  const { query: districtQuery } = useGetSurveys(provinceCode, !!provinceCode)

  const handleOpenModal = () => {
    setOpen(true)
  }

  const handleCloseModal = () => {
    setOpen(false)
  }

  const handleSubmit = async (values: CreateCenterRequest) => {
    await createCenter(values, () => {
      setOpen(false)
      onRefetch?.()
    })
  }

  return (
    <div>
      <AddCenterView
        open={open}
        isPending={isPendingCreate}
        onOpenModal={handleOpenModal}
        onCloseModal={handleCloseModal}
        onSubmit={handleSubmit}
        provinces={provinceQuery.data?.results || []}
        districts={districtQuery.data?.results || []}
        onProvinceChange={setProvinceCode}
      />
    </div>
  )
}

export default AddCenterContainer
