import DetailNguoiBenhContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/detail-nguoi-benh/index.container'

interface Props {
  open: boolean
  onClose: () => void
  patientRecord?: any
}

const DetailNguoiBenhPage = (props: Props) => {
  return (
    <div>
      <DetailNguoiBenhContainer open={props.open} onClose={props.onClose} patientRecord={props.patientRecord} />
    </div>
  )
}

export default DetailNguoiBenhPage
