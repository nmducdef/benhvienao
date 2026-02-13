import HoSoBenhAnContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.container'
import { HoSoBenhAnContextProvider } from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.context'

const HoSoBenhAnPage = () => {
  return (
    <HoSoBenhAnContextProvider>
      <HoSoBenhAnContainer />
    </HoSoBenhAnContextProvider>
  )
}

export default HoSoBenhAnPage
