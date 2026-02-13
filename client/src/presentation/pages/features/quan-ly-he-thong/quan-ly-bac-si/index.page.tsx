import QuanLyBacSiContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.container'
import { QuanLyBacSiContextProvider } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.context'

const QuanLyBacSiPage = () => {
  return (
    <QuanLyBacSiContextProvider>
      <QuanLyBacSiContainer />
    </QuanLyBacSiContextProvider>
  )
}

export default QuanLyBacSiPage
