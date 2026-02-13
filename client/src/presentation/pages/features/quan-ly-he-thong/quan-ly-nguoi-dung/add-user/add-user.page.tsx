import AddUserContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/add-user/add-user.container'

interface Props {
  onRefetch?: () => void
}

const AddUserPage = ({ onRefetch }: Props) => {
  return (
    <div>
      <AddUserContainer onRefetch={onRefetch} />
    </div>
  )
}

export default AddUserPage
