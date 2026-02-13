import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetPatientWithDocuments } from '@/presentation/hooks/patient-document/useGetPatientWithDocuments'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useQuanLyHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.context'
import QuanLyHoSoBenhAnView from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.view'
import { useEffect } from 'react'

const QuanLyHoSoBenhAnContainer = () => {
  const [, queryUtils] = useQueryParams()
  const centerIdParam = queryUtils.getParam('centerId')
  const pageParam = queryUtils.getParam('page')

  const { refetchGetList, setContext } = useQuanLyHoSoBenhAnContext()

  const centerId = centerIdParam ? Number(centerIdParam) : undefined
  const page = pageParam ? Number(pageParam) : 1

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryPatientWithDocuments } = useGetPatientWithDocuments({ CenterID: centerId, Limit: 10, Page: page })

  useEffect(() => {
    if (refetchGetList) {
      queryPatientWithDocuments.refetch().finally(() => {
        setContext((prev) => ({
          ...prev,
          refetchGetList: false
        }))
      })
    }
  }, [refetchGetList, queryPatientWithDocuments, setContext])

  return (
    <div>
      <QuanLyHoSoBenhAnView
        centerData={queryCenters.data?.results.data}
        centerLoading={queryCenters.isLoading}
        patientWithDocuments={queryPatientWithDocuments.data?.results}
        patientWithDocumentLoading={queryPatientWithDocuments.isLoading}
      />
    </div>
  )
}

export default QuanLyHoSoBenhAnContainer
