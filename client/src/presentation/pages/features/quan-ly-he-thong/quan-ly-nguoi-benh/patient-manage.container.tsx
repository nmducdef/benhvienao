import { useDeletePatient } from '@/presentation/hooks/patient/useDeletePatient'
import { useGetPatients } from '@/presentation/hooks/patient/useGetPatients'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import PatientManageView from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manage.view'
import { usePatientManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manager.context'
import { useEffect, useState } from 'react'

const PatientManageContainer = () => {
  const [_searchParams, { setParams, getParam }] = useQueryParams()
  const { updatePatient, setContext } = usePatientManageContext()

  const [deletePatientId, setDeletePatientId] = useState(0)

  const [filters, setFilters] = useState({
    pid: getParam('pid') || '',
    patientName: getParam('patientName') || '',
    sex: getParam('sex') ? getParam('sex') === 'true' : undefined,
    page: Number(getParam('page')) || 1,
    limit: Number(getParam('limit')) || 20
  })

  const { query: queryPatients } = useGetPatients(filters)
  const { deletePatient, isPending: isPendingDelete } = useDeletePatient(deletePatientId)

  useEffect(() => {
    setParams({
      pid: filters.pid,
      patientName: filters.patientName,
      sex: filters.sex !== undefined ? String(filters.sex) : '',
      page: filters.page,
      limit: filters.limit
    })
  }, [filters])

  useEffect(() => {
    if (updatePatient) {
      queryPatients.refetch()
      setContext((prev) => ({ ...prev, updatePatient: false }))
    }
  }, [updatePatient])

  const handleFilter = (values: { pid?: string; patientName?: string; sex?: boolean }) => {
    setFilters({
      ...filters,
      pid: values.pid || '',
      patientName: values.patientName || '',
      sex: values.sex,
      page: 1
    })
  }

  const handleRefetch = () => {
    queryPatients.refetch()
  }

  const handleDeletePatient = (value: number) => {
    setDeletePatientId(value)
    deletePatient(() => {
      queryPatients.refetch()
    })
  }

  const handleTableChange = (pagination: any) => {
    setFilters({
      ...filters,
      page: pagination.current,
      limit: pagination.pageSize
    })
  }

  return (
    <div>
      <PatientManageView
        data={queryPatients.data?.results}
        isLoading={queryPatients.isLoading}
        onFilter={handleFilter}
        onTableChange={handleTableChange}
        onRefetch={handleRefetch}
        pagination={{
          current: filters.page,
          pageSize: filters.limit,
          total: queryPatients.data?.results?.meta.total || 0
        }}
        onDeletePatient={handleDeletePatient}
        isPendingDelete={isPendingDelete}
      />
    </div>
  )
}

export default PatientManageContainer
