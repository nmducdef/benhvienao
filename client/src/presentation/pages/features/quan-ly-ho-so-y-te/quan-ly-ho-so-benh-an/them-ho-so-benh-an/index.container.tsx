import { useState } from 'react'
import { useGetCenters } from '@/presentation/hooks/center/useGetCenters'
import { useGetPatientByCenter } from '@/presentation/hooks/patient/useGetPatientByCenter'
import ThemHoSoBenhAnView from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/them-ho-so-benh-an/index.view'
import { useCreatePatientDocument } from '@/presentation/hooks/patient-document/useCreatePatientDocument'
import type { CreatePatientDocumentRequest } from '@/domain/model/PatientDocument'
import { useQuanLyHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.context'

const ThemHoSoBenhAnContainer = () => {
  const [centerId, setCenterId] = useState<number>()

  const { setContext } = useQuanLyHoSoBenhAnContext()

  const { query: queryCenters } = useGetCenters({ limit: 99 })
  const { query: queryPatientByCenter } = useGetPatientByCenter(Number(centerId), { limit: 999 }, !!centerId)
  const { createPatientDocument, isPending: _isPendingCreate } = useCreatePatientDocument()

  const centerOptions =
    queryCenters.data?.results.data.map((c) => ({
      value: c.CenterID,
      label: c.CenterName
    })) || []

  const patientOptions =
    queryPatientByCenter.data?.results.data.map((p) => ({
      value: p.Patient_ID,
      label: p.Patient_Name
    })) || []

  const handleSubmit = (payload: any) => {
    const files: File[] = (payload.files || []).map((f: any) => f.originFileObj).filter(Boolean)

    if (!files.length) return

    const request: CreatePatientDocumentRequest = {
      Patient_ID: payload.patientId,
      CenterID: payload.centerId,
      Title: payload.title,
      Description: payload.description || '',
      VisitDate: payload.visitDate,
      files: files as any
    }

    createPatientDocument(request, () => {
      setContext((prev) => ({ ...prev, refetchGetList: true }))
    })
  }

  return (
    <ThemHoSoBenhAnView
      centerOptions={centerOptions}
      patientOptions={patientOptions}
      onCenterChange={setCenterId}
      patientLoading={queryPatientByCenter.isLoading}
      onSubmit={handleSubmit}
    />
  )
}

export default ThemHoSoBenhAnContainer
