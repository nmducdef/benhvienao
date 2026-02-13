import { useAssignRoleForUser } from '@/presentation/hooks/role/useAssignRoleForUser'
import { useGetRoleByUser } from '@/presentation/hooks/role/useGetRoleByUser'
import EditRoleView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/edit-role/index.view'
import { useQuanLyPhanQuyenContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.context'

const EditRoleContainer = () => {
  const { userId } = useQuanLyPhanQuyenContext()
  const { query: queryRoleByUser } = useGetRoleByUser(userId ?? 0, !!userId)
  const { assignRoleForUser, isPending: isPendingAssign } = useAssignRoleForUser()

  const handleAssignRoles = (roleIds: number[]) => {
    if (!userId) return

    assignRoleForUser({
      userId,
      roleIds
    })
  }

  return (
    <div>
      <EditRoleView
        dataRoleByUser={queryRoleByUser.data?.results}
        isLoadingData={queryRoleByUser.isLoading}
        onAssignRoles={handleAssignRoles}
        isPendingAssign={isPendingAssign}
      />
    </div>
  )
}

export default EditRoleContainer
