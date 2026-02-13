import EditUserContainer from './index.container'

interface Props {
  onRefetch?: () => void
}

const EditUserPage = ({ onRefetch }: Props) => {
  return <EditUserContainer onRefetch={onRefetch} />
}

export default EditUserPage
