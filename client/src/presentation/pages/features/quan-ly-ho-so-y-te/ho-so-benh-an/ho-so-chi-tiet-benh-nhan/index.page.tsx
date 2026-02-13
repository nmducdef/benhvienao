import HoSoChiTietBenhNhanContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/ho-so-chi-tiet-benh-nhan/index.container'

interface Props {
  open: boolean
  onClose: () => void
}

const HoSoChiTietBenhNhanPage = ({ open, onClose }: Props) => {
  return <HoSoChiTietBenhNhanContainer open={open} onClose={onClose} />
}

export default HoSoChiTietBenhNhanPage
