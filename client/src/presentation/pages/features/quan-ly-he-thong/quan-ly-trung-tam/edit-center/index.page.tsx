import EditCenterContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/edit-center/index.container'

interface Props {
  open: boolean
  onClose: () => void
  centerId?: number | null
}

const EditCenterPage = (props: Props) => {
  return (
    <div>
      <EditCenterContainer open={props.open} onClose={props.onClose} centerId={props.centerId} />
    </div>
  )
}

export default EditCenterPage
