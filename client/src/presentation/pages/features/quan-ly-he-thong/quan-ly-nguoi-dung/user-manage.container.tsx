import { useDeleteUser } from '@/presentation/hooks/user/useDeleteUser'
import { useGetUsers } from '@/presentation/hooks/user/useGetUsers'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useUserManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.context'
import UserManageView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.view'
import { useEffect, useState } from 'react'

const UserManageContainer = () => {
  const [_searchParams, { setParams, getParam }] = useQueryParams()
  const { selectUserIdDelete, setContext } = useUserManageContext()

  const [filters, setFilters] = useState({
    username: getParam('username') || '',
    fullName: getParam('fullName') || '',
    phone: getParam('phone') || '',
    status: getParam('status') || '',
    page: Number(getParam('page')) || 1,
    limit: Number(getParam('limit')) || 10
  })

  const { query: queryUsers } = useGetUsers(filters)
  const { deleteUser } = useDeleteUser(selectUserIdDelete ?? 0, !!selectUserIdDelete)

  useEffect(() => {
    setParams({
      username: filters.username,
      fullName: filters.fullName,
      phone: filters.phone,
      status: filters.status,
      page: filters.page,
      limit: filters.limit
    })
  }, [filters])

  const handleFilter = (values: { username?: string; fullName?: string; phone?: string; status?: string }) => {
    setFilters({
      ...filters,
      username: values.username || '',
      fullName: values.fullName || '',
      phone: values.phone || '',
      status: values.status || '',
      page: 1
    })
  }

  const handleRefetch = () => {
    queryUsers.refetch()
  }

  const handleTableChange = (pagination: any) => {
    setFilters({
      ...filters,
      page: pagination.current,
      limit: pagination.pageSize
    })
  }

  useEffect(() => {
    if (!selectUserIdDelete) return

    deleteUser(() => {
      setContext((prev) => ({ ...prev, selectUserIdDelete: undefined }))
      handleRefetch()
    })
  }, [selectUserIdDelete])

  return (
    <div>
      <UserManageView
        data={queryUsers.data?.results}
        isLoading={queryUsers.isLoading}
        onFilter={handleFilter}
        onTableChange={handleTableChange}
        onRefetch={handleRefetch}
        pagination={{
          current: filters.page,
          pageSize: filters.limit,
          total: queryUsers.data?.results?.meta.total || 0
        }}
      />
    </div>
  )
}

export default UserManageContainer
