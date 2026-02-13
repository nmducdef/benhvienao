import QuanLyPhanQuyenContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.container'
import { QuanLyPhanQuyenContextProvider } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.context'

const QuanLyPhanQuyenPage = () => {
  return (
    <QuanLyPhanQuyenContextProvider>
      <QuanLyPhanQuyenContainer />
    </QuanLyPhanQuyenContextProvider>
  )
}

export default QuanLyPhanQuyenPage
