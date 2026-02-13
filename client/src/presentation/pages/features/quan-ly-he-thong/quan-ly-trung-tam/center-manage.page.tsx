import CenterManageContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.container'
import { CenterManageContextProvider } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.context'

const CenterManagePage = () => {
  return (
    <CenterManageContextProvider>
      <CenterManageContainer />
    </CenterManageContextProvider>
  )
}

export default CenterManagePage
