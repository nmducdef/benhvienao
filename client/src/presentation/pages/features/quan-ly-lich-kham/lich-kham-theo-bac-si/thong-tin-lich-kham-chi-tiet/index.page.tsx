import ThongTinLichSuKhamChiTietContainer from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/thong-tin-lich-kham-chi-tiet/index.container'

interface Props {
  open: boolean
  onClose: () => void
}

const ThongTinLichSuKhamChiTietPage = ({ open, onClose }: Props) => {
  return <ThongTinLichSuKhamChiTietContainer open={open} onClose={onClose} />
}

export default ThongTinLichSuKhamChiTietPage
