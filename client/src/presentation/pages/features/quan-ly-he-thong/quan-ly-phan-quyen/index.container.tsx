import { useGetPermissionByUser } from '@/presentation/hooks/permission/useGetPermissionByUser'
import { useGetRoleByUser } from '@/presentation/hooks/role/useGetRoleByUser'
import { useGetUsers } from '@/presentation/hooks/user/useGetUsers'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import QuanLyPhanQuyenView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.view'
import { useEffect, useState } from 'react'

const QuanLyPhanQuyenContainer = () => {
  const [_searchParams, { setParams, getParam }] = useQueryParams()

  const [filters, setFilters] = useState({
    username: getParam('username') || '',
    fullName: getParam('fullName') || '',
    phone: getParam('phone') || '',
    status: 'ACTIVE',
    page: Number(getParam('page')) || 1,
    limit: Number(getParam('limit')) || 20
  })

  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)

  const { query: queryUsers } = useGetUsers(filters)
  const { query: queryPermissionByUser } = useGetPermissionByUser(selectedUserId || undefined, !!selectedUserId)
  const { query: queryRoleByUser } = useGetRoleByUser(selectedUserId || 0, !!selectedUserId)

  useEffect(() => {
    setParams({
      username: filters.username,
      fullName: filters.fullName,
      phone: filters.phone,
      page: filters.page,
      limit: filters.limit
    })
  }, [filters])

  const handleFilter = (values: { username?: string; fullName?: string; phone?: string }) => {
    setFilters({
      ...filters,
      username: values.username || '',
      fullName: values.fullName || '',
      phone: values.phone || '',
      page: 1
    })
  }

  const handleSelectUser = (userId: number) => {
    setSelectedUserId(userId)
  }

  const handleTableChange = (pagination: any) => {
    setFilters({
      ...filters,
      page: pagination.current,
      limit: pagination.pageSize
    })
  }

  return (
    <div>
      <QuanLyPhanQuyenView
        users={queryUsers.data?.results?.data}
        isLoadingUsers={queryUsers.isLoading}
        selectedUserId={selectedUserId}
        permissions={queryPermissionByUser.data?.results}
        isLoadingPermissions={queryPermissionByUser.isLoading}
        userRoles={queryRoleByUser.data?.results}
        isLoadingUserRoles={queryRoleByUser.isLoading}
        onFilter={handleFilter}
        onSelectUser={handleSelectUser}
        onTableChange={handleTableChange}
        pagination={{
          current: filters.page,
          pageSize: filters.limit,
          total: queryUsers.data?.results?.meta.total || 0
        }}
      />
    </div>
  )
}

export default QuanLyPhanQuyenContainer
