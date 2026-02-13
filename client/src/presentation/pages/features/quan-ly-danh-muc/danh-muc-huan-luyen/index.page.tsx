import QuanLyDanhMucHuanLuyenContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.container'
import { DanhMucHuanLuyenContextProvider } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.context'

const QuanLyDanhMucHuanLuyenPage = () => {
  return (
    <DanhMucHuanLuyenContextProvider>
      <QuanLyDanhMucHuanLuyenContainer />
    </DanhMucHuanLuyenContextProvider>
  )
}

export default QuanLyDanhMucHuanLuyenPage
