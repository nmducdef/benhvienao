import { useAddFileToBatch } from '@/presentation/hooks/patient-document/useAddFileToBatch'
import ThemHoSoChiTietView from './index.view'

interface Props {
  open: boolean
  onClose: () => void
  batchId: string
  onUploaded?: () => void
}

const ThemHoSoChiTietContainer = ({ open, onClose, batchId, onUploaded }: Props) => {
  console.log(batchId)

  const { addFile, isPending } = useAddFileToBatch(batchId)

  const handleUpload = (files: any[]) => {
    if (!files.length) return

    const fileObjects: File[] = files.map((f) => f.originFileObj)

    addFile({ files: fileObjects as any }, () => {
      onUploaded?.()
      onClose()
    })
  }

  return <ThemHoSoChiTietView open={open} loading={isPending} onClose={onClose} onSubmit={handleUpload} />
}

export default ThemHoSoChiTietContainer
