import { useGetAssessmentSubCategory } from '@/presentation/hooks/assessment/useGetAssessmentSubCategory'
import DanhMucConView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-con/index.view'
import { useDanhMucDanhGiaContext } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/index.context'

const DanhMucConContainer = () => {
  const { selectCategoryId } = useDanhMucDanhGiaContext()

  const { query: querySubCategories } = useGetAssessmentSubCategory(
    selectCategoryId ?? 0,
    undefined,
    !!selectCategoryId
  )

  return (
    <div>
      <DanhMucConView subCategoryData={querySubCategories.data?.results} />
    </div>
  )
}

export default DanhMucConContainer
