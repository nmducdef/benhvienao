import DatKhamChoNguoiBenhContainer from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.container'
import { DatLichChoNguoiBenhContextProvider } from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.context'

const DatKhamChoNguoiBenhPage = () => {
  return (
    <DatLichChoNguoiBenhContextProvider>
      <DatKhamChoNguoiBenhContainer />
    </DatLichChoNguoiBenhContextProvider>
  )
}

export default DatKhamChoNguoiBenhPage
