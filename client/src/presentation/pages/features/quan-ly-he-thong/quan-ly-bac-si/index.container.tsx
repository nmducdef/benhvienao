import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useDeleteDoctor } from '@/presentation/hooks/doctor/useDeleteDoctor'
import { useGetDoctorByCenter } from '@/presentation/hooks/doctor/useGetDoctorByCenter'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useQuanLyBacSiContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.context'
import QuanLyBacSiView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.view'
import { useEffect, useState } from 'react'

const QuanLyBacSiContainer = () => {
  const [, { getParam, setParam }] = useQueryParams()
  const centerIdFromUrl = getParam('centerId')
  const pageFromUrl = getParam('page')
  const centerId = centerIdFromUrl ? Number(centerIdFromUrl) : undefined
  const page = pageFromUrl ? Number(pageFromUrl) : 1

  const [deleteDoctorId, setDeleteDoctorId] = useState(0)

  const { setContext, refetchGetList } = useQuanLyBacSiContext()

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryDoctors } = useGetDoctorByCenter({ centerId: Number(centerId), page, limit: 10 })
  const { deleteDoctor, isPending: isPendingDelete } = useDeleteDoctor(deleteDoctorId)

  console.log(refetchGetList)

  useEffect(() => {
    if (refetchGetList) {
      queryDoctors.refetch()
      setContext((prev) => ({ ...prev, refetchGetList: false }))
    }
  }, [refetchGetList, queryDoctors, setContext])

  const handlePageChange = (newPage: number) => {
    setParam('page', newPage)
  }

  const handleDelete = (value: any) => {
    setDeleteDoctorId(value)
    deleteDoctor(() => {
      setContext((prev) => ({ ...prev, refetchGetList: true }))
    })
  }

  return (
    <div>
      <QuanLyBacSiView
        centerData={queryCenters.data?.results.data}
        doctorData={queryDoctors.data?.results}
        onPageChange={handlePageChange}
        onDeleteDoctor={handleDelete}
        isPendingDelete={isPendingDelete}
      />
    </div>
  )
}

export default QuanLyBacSiContainer
