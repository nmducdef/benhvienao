import type { UpdateTrainingCategoryRequest } from '@/domain/model/Training'
import { useGetCategoryById } from '@/presentation/hooks/training/useGetCategoryById'
import { useUpdateTrainingCategory } from '@/presentation/hooks/training/useUpdateTrainingCategory'
import EditDanhMucHuanLuyenView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/edit/index.view'
import { useDanhMucHuanLuyenContext } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.context'

interface EditDanhMucHuanLuyenContainerProps {
  open: boolean
  onClose: () => void
  categoryId?: number
}

const EditDanhMucHuanLuyenContainer = ({ open, onClose, categoryId }: EditDanhMucHuanLuyenContainerProps) => {
  const { setContext } = useDanhMucHuanLuyenContext()

  const { query: queryCategory } = useGetCategoryById(Number(categoryId), !!categoryId)
  const { updateCategory, isPending } = useUpdateTrainingCategory(Number(categoryId))

  const handleSubmit = (values: UpdateTrainingCategoryRequest) => {
    updateCategory(values, () => {
      setContext((prev) => ({ ...prev, refetchGetList: true }))
    })
    onClose()
  }

  return (
    <EditDanhMucHuanLuyenView
      open={open}
      onClose={onClose}
      categoryData={queryCategory.data?.results}
      onSubmit={handleSubmit}
      isPending={isPending}
    />
  )
}

export default EditDanhMucHuanLuyenContainer
