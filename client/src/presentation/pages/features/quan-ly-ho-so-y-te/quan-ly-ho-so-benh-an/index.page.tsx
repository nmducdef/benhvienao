import QuanLyHoSoBenhAnContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.container'
import { QuanLyHoSoBenhAnContextProvider } from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.context'

const QuanLyHoSoBenhAnPage = () => {
  return (
    <QuanLyHoSoBenhAnContextProvider>
      <QuanLyHoSoBenhAnContainer />
    </QuanLyHoSoBenhAnContextProvider>
  )
}

export default QuanLyHoSoBenhAnPage
