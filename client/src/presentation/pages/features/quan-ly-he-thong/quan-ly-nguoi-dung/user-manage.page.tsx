import UserManageContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.container'
import { UserManageContextProvider } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.context'

const UserManagePage = () => {
  return (
    <UserManageContextProvider>
      <UserManageContainer />
    </UserManageContextProvider>
  )
}

export default UserManagePage
