import type { CreateAssessmentSubcategoryRequest } from '@/domain/model/Assessment'
import { useCreateAssessmentSubCategory } from '@/presentation/hooks/assessment/useCreateAssessmentSubCategory'
import { useGetAssessmentCategory } from '@/presentation/hooks/assessment/useGetAssessmentCategory'
import AddDanhMucConView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-con/add-danh-muc-con/index.view'

const AddDanhMucConContainer = () => {
  const { query: queryAssessmentCategories } = useGetAssessmentCategory()
  const { createSubCategory, isPending } = useCreateAssessmentSubCategory()

  const assessmentCategoryOptions = queryAssessmentCategories.data?.results.map((cat) => ({
    value: cat.categoryId,
    label: cat.categoryName
  }))

  const handleSubmit = (values: CreateAssessmentSubcategoryRequest) => {
    createSubCategory(values)
  }

  return (
    <div>
      <AddDanhMucConView
        categoryOptions={assessmentCategoryOptions}
        onSubmit={handleSubmit}
        isPendingCreate={isPending}
      />
    </div>
  )
}

export default AddDanhMucConContainer
