import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetUserById } from '@/presentation/hooks/user/useGetUserById'
import { useUpdateUser } from '@/presentation/hooks/user/useUpdateUser'
import { useUserManageContext } from '../user-manage.context'
import EditUserView from './index.view'

interface Props {
  onRefetch?: () => void
}

const EditUserContainer = ({ onRefetch }: Props) => {
  const { selectUserIdEdit, setContext } = useUserManageContext()

  const { query: queryUserById } = useGetUserById(selectUserIdEdit ?? 0, !!selectUserIdEdit)
  const { query: queryCenters } = useGetCenters({ limit: 100 })
  const { updateUser, isPending: isPendingUpdate } = useUpdateUser(selectUserIdEdit ?? 0, !!selectUserIdEdit)

  const handleClose = () => {
    setContext({ selectUserIdEdit: undefined })
  }

  const handleUpdate = (value: any) => {
    updateUser(value, () => {
      onRefetch?.()
      handleClose()
    })
  }

  return (
    <EditUserView
      open={!!selectUserIdEdit}
      onCancel={handleClose}
      record={queryUserById.data?.results}
      loading={queryUserById.isLoading || queryCenters.isLoading || isPendingUpdate}
      centers={queryCenters.data?.results.data}
      onSubmit={handleUpdate}
    />
  )
}

export default EditUserContainer
