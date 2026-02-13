import { useGetAssessmentCategory } from '@/presentation/hooks/assessment/useGetAssessmentCategory'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import DanhMucChaView from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-cha/index.view'

const DanhMucChaContainer = () => {
  const [, { getParam, setParam }] = useQueryParams()
  const keyword = getParam('keyword') || ''

  const { query: queryAssessmentCategories } = useGetAssessmentCategory({ keyword })

  const handleSearch = (searchKeyword: string) => {
    setParam('keyword', searchKeyword)
  }

  return (
    <div>
      <DanhMucChaView
        assessmentCategoryData={queryAssessmentCategories.data?.results}
        assessmentCategoryLoading={queryAssessmentCategories.isLoading}
        onSearch={handleSearch}
        initialKeyword={keyword}
      />
    </div>
  )
}

export default DanhMucChaContainer
