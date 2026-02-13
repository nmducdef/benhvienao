import { useDeleteFile } from '@/presentation/hooks/patient-document/useDeleteFile'
import HoSoBenhAnChiTietView from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/ho-so-benh-an-chi-tiet/index.view'
import { Modal } from 'antd'
import { useState } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  files?: any[]
  patientInfo?: any
  batchId?: string
  onDeleted?: () => void
}

const HoSoBenhAnChiTietContainer = (props: Props) => {
  const [deletingDocId, setDeletingDocId] = useState<number>(0)
  const { deleteFile } = useDeleteFile(deletingDocId)

  const handleDelete = (documentId: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa tài liệu này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk: () => {
        setDeletingDocId(Number(documentId))

        setTimeout(() => {
          deleteFile(() => {
            props.onDeleted?.()
          })
        }, 0)
      }
    })
  }

  return (
    <HoSoBenhAnChiTietView
      open={props.open}
      onClose={props.onClose}
      files={props.files}
      patientInfo={props.patientInfo}
      batchId={props.batchId || ''}
      onDelete={handleDelete}
    />
  )
}

export default HoSoBenhAnChiTietContainer
