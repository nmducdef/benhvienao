import AddCenterContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/add-center/add-center.container'

interface Props {
  onRefetch?: () => void
}

const AddCenterPage = ({ onRefetch }: Props) => {
  return (
    <div>
      <AddCenterContainer onRefetch={onRefetch} />
    </div>
  )
}

export default AddCenterPage
