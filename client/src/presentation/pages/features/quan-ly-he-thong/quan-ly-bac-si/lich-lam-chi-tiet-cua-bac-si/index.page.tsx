import LichLamChiTietCuaBacSiContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/lich-lam-chi-tiet-cua-bac-si/index.container'

interface Props {
    open: boolean
    onClose: () => void
    doctorId?: number
    doctorName?: string
}

const LichLamChiTietCuaBacSiPage = ({ open, onClose, doctorId, doctorName }: Props) => {
    return <LichLamChiTietCuaBacSiContainer open={open} onClose={onClose} doctorId={doctorId} doctorName={doctorName} />
}

export default LichLamChiTietCuaBacSiPage
