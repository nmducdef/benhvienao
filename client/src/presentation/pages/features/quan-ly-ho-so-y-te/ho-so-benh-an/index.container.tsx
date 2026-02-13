import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetDocumentByPatient } from '@/presentation/hooks/patient-document/useGetDocumentByPatient'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.context'
import HoSoBenhAnView from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.view'
import { useEffect, useState } from 'react'

const HoSoBenhAnContainer = () => {
  const [, { getParam }] = useQueryParams()
  const { setContext } = useHoSoBenhAnContext()

  const [filters, setFilters] = useState(() => {
    const centerId = getParam('CenterID')
    const patientId = getParam('Patient_ID')
    const fromDate = getParam('fromDate')
    const toDate = getParam('toDate')
    const patientPage = getParam('PatientPage')
    const patientLimit = getParam('PatientLimit')
    const batchPage = getParam('BatchPage')
    const batchLimit = getParam('BatchLimit')

    return {
      CenterID: centerId ? Number(centerId) : undefined,
      Patient_ID: patientId ? Number(patientId) : undefined,
      FromDate: fromDate || undefined,
      ToDate: toDate || undefined,
      PatientPage: patientPage ? Number(patientPage) : undefined,
      PatientLimit: patientLimit ? Number(patientLimit) : undefined,
      BatchPage: batchPage ? Number(batchPage) : undefined,
      BatchLimit: batchLimit ? Number(batchLimit) : undefined
    }
  })

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryDocumentByPatient } = useGetDocumentByPatient(filters)

  useEffect(() => {
    setContext({ refetch: queryDocumentByPatient.refetch })
  }, [queryDocumentByPatient.refetch, setContext])

  const centerOptions = queryCenters.data?.results.data.map((center) => ({
    value: center.CenterID,
    label: center.CenterName
  }))

  const handleSearch = (values: any) => {
    setFilters({
      CenterID: values.CenterID,
      Patient_ID: values.Patient_ID,
      FromDate: values.DateRange ? values.DateRange[0].format('YYYY-MM-DD') : undefined,
      ToDate: values.DateRange ? values.DateRange[1].format('YYYY-MM-DD') : undefined,
      PatientPage: undefined,
      PatientLimit: undefined,
      BatchPage: undefined,
      BatchLimit: undefined
    })
  }

  const handleReset = () => {
    setFilters({
      CenterID: undefined,
      Patient_ID: undefined,
      FromDate: undefined,
      ToDate: undefined,
      PatientPage: undefined,
      PatientLimit: undefined,
      BatchPage: undefined,
      BatchLimit: undefined
    })
  }

  const handlePatientPageChange = (centerId: number, page: number) => {
    setFilters((prev) => ({
      ...prev,
      CenterID: centerId,
      PatientPage: page,
      PatientLimit: 1
    }))
  }

  const handleBatchPageChange = (centerId: number, patientId: number, page: number) => {
    setFilters((prev) => ({
      ...prev,
      CenterID: centerId,
      Patient_ID: patientId,
      BatchPage: page,
      BatchLimit: 1
    }))
  }

  return (
    <div>
      <HoSoBenhAnView
        centerOptions={centerOptions}
        onSearch={handleSearch}
        onReset={handleReset}
        onPatientPageChange={handlePatientPageChange}
        onBatchPageChange={handleBatchPageChange}
        dataDocument={queryDocumentByPatient.data?.results}
        loading={queryDocumentByPatient.isLoading}
      />
    </div>
  )
}

export default HoSoBenhAnContainer
