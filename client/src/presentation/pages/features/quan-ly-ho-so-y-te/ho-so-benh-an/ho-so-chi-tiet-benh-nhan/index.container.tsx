import HoSoChiTietBenhNhanView from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/ho-so-chi-tiet-benh-nhan/index.view'

interface Props {
  open: boolean
  onClose: () => void
}

const HoSoChiTietBenhNhanContainer = ({ open, onClose }: Props) => {
  return <HoSoChiTietBenhNhanView open={open} onClose={onClose} />
}

export default HoSoChiTietBenhNhanContainer
