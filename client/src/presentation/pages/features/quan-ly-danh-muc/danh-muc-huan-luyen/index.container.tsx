import { useDeleteCategory } from '@/presentation/hooks/training/useDeleteCategory'
import { useGetListTrainingCategory } from '@/presentation/hooks/training/useGetListTrainingCategory'
import { useDanhMucHuanLuyenContext } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.context'
import QuanLyDanhMucHuanLuyenView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.view'
import { useEffect, useState } from 'react'

const QuanLyDanhMucHuanLuyenContainer = () => {
  const { refetchGetList, setContext } = useDanhMucHuanLuyenContext()

  const [deleteCategoryId, setDeleteCategoryId] = useState(0)

  const { query: queryTrainingCategory } = useGetListTrainingCategory()
  const { deleteCategory } = useDeleteCategory(deleteCategoryId)

  useEffect(() => {
    if (refetchGetList) {
      queryTrainingCategory.refetch().then(() => {
        setContext((prev) => ({ ...prev, refetchGetList: false }))
      })
    }
  }, [refetchGetList])

  const handleDelete = (value: any) => {
    setDeleteCategoryId(value)
    deleteCategory(() => queryTrainingCategory.refetch())
  }

  return (
    <div>
      <QuanLyDanhMucHuanLuyenView
        categoryData={queryTrainingCategory.data?.results}
        categoryLoading={queryTrainingCategory.isLoading}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default QuanLyDanhMucHuanLuyenContainer
