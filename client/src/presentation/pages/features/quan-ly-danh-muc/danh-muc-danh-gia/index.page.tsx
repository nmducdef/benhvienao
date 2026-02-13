import DanhMucDanhGiaContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/index.container'
import { DanhMucDanhGiaContextProvider } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/index.context'

const DanhMucDanhGiaPage = () => {
  return (
    <DanhMucDanhGiaContextProvider>
      <DanhMucDanhGiaContainer />
    </DanhMucDanhGiaContextProvider>
  )
}

export default DanhMucDanhGiaPage
