import PatientManageContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manage.container'
import { PatientManageContextProvider } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manager.context'

const PatientManagePage = () => {
  return (
    <PatientManageContextProvider>
      <PatientManageContainer />
    </PatientManageContextProvider>
  )
}

export default PatientManagePage
