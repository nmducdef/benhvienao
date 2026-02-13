import LichKhamChiTietView from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/lich-kham-chi-tiet/index.view'

interface Props {
  open: boolean
  onClose: () => void
}

const LichKhamChiTietContainer = ({ open, onClose }: Props) => {
  return <LichKhamChiTietView open={open} onClose={onClose} />
}

export default LichKhamChiTietContainer
