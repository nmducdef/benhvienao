import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useCreateDoctor } from '@/presentation/hooks/doctor/useCreateDoctor'
import AddBacSiView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/add-bac-si/index.view'
import { useQuanLyBacSiContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.context'

const AddBacSiContainer = () => {
  const { setContext } = useQuanLyBacSiContext()

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { createDoctor } = useCreateDoctor()

  const centerOptions = queryCenters.data?.results.data.map((c) => ({ value: c.CenterID, label: c.CenterName }))

  const handleCreateDoctor = (values: any) => {
    createDoctor(values, () => {
      setContext((prev) => ({ ...prev, refetchGetList: true }))
    })
  }

  return (
    <div>
      <AddBacSiView centerOptions={centerOptions} onSubmit={handleCreateDoctor} />
    </div>
  )
}

export default AddBacSiContainer
