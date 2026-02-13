import { useGetDoctorDetail } from '@/presentation/hooks/doctor/useGetDoctorDetail'
import { useUpdateDoctor } from '@/presentation/hooks/doctor/useUpdateDoctor'
import EditBacSiView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/edit-bac-si/index.view'
import { useQuanLyBacSiContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.context'

interface Props {
  open: boolean
  onClose: () => void
  selectedDoctor?: any
}

const EditBacSiContainer = (props: Props) => {
  const { query: queryDetail } = useGetDoctorDetail(
    Number(props.selectedDoctor?.doctorId),
    !!props.selectedDoctor?.doctorId
  )
  const { updateDoctor } = useUpdateDoctor(+props.selectedDoctor?.doctorId)

  const { setContext } = useQuanLyBacSiContext()

  const handleSubmit = (values: any) => {
    updateDoctor(values, () => {
      setContext((prev) => ({ ...prev, refetchGetList: true }))
    })
  }

  return (
    <EditBacSiView
      open={props.open}
      onClose={props.onClose}
      onSubmit={handleSubmit}
      initialValues={queryDetail.data?.results}
      isPedingUpdate={queryDetail.isPending}
    />
  )
}

export default EditBacSiContainer
