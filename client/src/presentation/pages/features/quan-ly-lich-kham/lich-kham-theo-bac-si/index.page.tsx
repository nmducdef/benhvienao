import LichKhamTheoBacSiContainer from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.container'
import { LichKhamTheoBacSiContextProvider } from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.context'

const LichKhamTheoBacSiPage = () => {
  return (
    <LichKhamTheoBacSiContextProvider>
      <LichKhamTheoBacSiContainer />
    </LichKhamTheoBacSiContextProvider>
  )
}

export default LichKhamTheoBacSiPage
