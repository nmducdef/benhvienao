import LichKhamChiTietContainer from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/lich-kham-chi-tiet/index.container'

interface Props {
  open: boolean
  onClose: () => void
}

const LichKhamChiTietPage = ({ onClose, open }: Props) => {
  return (
    <div>
      <LichKhamChiTietContainer open={open} onClose={onClose} />
    </div>
  )
}

export default LichKhamChiTietPage
