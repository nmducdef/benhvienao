import { useDeleteCenter } from '@/presentation/hooks/center/useDeleteCenter'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useCenterManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.context'
import CenterManageView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.view'
import { useEffect, useState } from 'react'

const CenterManageContainer = () => {
  const { updateCenterStatus, setContext } = useCenterManageContext()

  const [_searchParams, { setParams, getParam }] = useQueryParams()

  const [deleteCenterId, setDeleteCenterId] = useState(0)
  const [filters, setFilters] = useState({
    centerName: getParam('centerName') || '',
    phone: getParam('phone') || '',
    page: Number(getParam('page')) || 1,
    limit: Number(getParam('limit')) || 10
  })

  const { query: queryCenters } = useGetCenters(filters)
  const { deleteCenter, isPending: isPendingDelete } = useDeleteCenter(deleteCenterId)

  useEffect(() => {
    setParams({
      centerName: filters.centerName,
      phone: filters.phone,
      page: filters.page,
      limit: filters.limit
    })
  }, [filters])

  useEffect(() => {
    if (updateCenterStatus) {
      queryCenters.refetch()
      setContext({ updateCenterStatus: false })
    }
  }, [updateCenterStatus])

  const handleFilter = (values: { centerName?: string; phone?: string }) => {
    setFilters({
      ...filters,
      centerName: values.centerName || '',
      phone: values.phone || '',
      page: 1
    })
  }

  const handleRefetch = () => {
    queryCenters.refetch()
  }

  const handleTableChange = (pagination: any) => {
    setFilters({
      ...filters,
      page: pagination.current,
      limit: pagination.pageSize
    })
  }

  const handleDeleteCenter = async (centerId: number) => {
    setDeleteCenterId(centerId)
    deleteCenter(() => {
      queryCenters.refetch()
    })
  }

  return (
    <div>
      <CenterManageView
        data={queryCenters.data?.results}
        isLoading={queryCenters.isLoading}
        onFilter={handleFilter}
        onTableChange={handleTableChange}
        onRefetch={handleRefetch}
        pagination={{
          current: filters.page,
          pageSize: filters.limit,
          total: queryCenters.data?.results?.meta.total || 0
        }}
        onDeleteCenter={handleDeleteCenter}
        isPendingDelete={isPendingDelete}
      />
    </div>
  )
}

export default CenterManageContainer
