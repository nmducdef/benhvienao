import type { CreateTrainingCategoryRequest } from '@/domain/model/Training'
import { useCreateTrainingCategory } from '@/presentation/hooks/training/useCreateTrainingCategory'
import AddDanhMucHuanLuyenView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/add/index.view'
import { useDanhMucHuanLuyenContext } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.context'

const AddDanhMucHuanLuyenContainer = () => {
  const { setContext } = useDanhMucHuanLuyenContext()

  const { createCategory, isPending } = useCreateTrainingCategory()

  const handleSubmit = async (data: CreateTrainingCategoryRequest) => {
    try {
      createCategory(data, () => {
        setContext((prev) => ({ ...prev, refetchGetList: true }))
      })
    } catch (error) {
      console.error('Create failed:', error)
    }
  }

  return <AddDanhMucHuanLuyenView onSubmit={handleSubmit} isPending={isPending} />
}

export default AddDanhMucHuanLuyenContainer
