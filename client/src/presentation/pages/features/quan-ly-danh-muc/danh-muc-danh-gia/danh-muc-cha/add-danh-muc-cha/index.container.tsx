import { useCreateAssessmentCategory } from '@/presentation/hooks/assessment/useCreateAssessmentCategory'
import AddDanhMucChaView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-cha/add-danh-muc-cha/index.view'

const AddDanhMucChaContainer = () => {
  const { createCategory, isPending } = useCreateAssessmentCategory()

  const handleSubmit = async (formValues: any) => {
    createCategory(formValues, () => {})
  }

  return (
    <div>
      <AddDanhMucChaView onSubmit={handleSubmit} isPending={isPending} />
    </div>
  )
}

export default AddDanhMucChaContainer
