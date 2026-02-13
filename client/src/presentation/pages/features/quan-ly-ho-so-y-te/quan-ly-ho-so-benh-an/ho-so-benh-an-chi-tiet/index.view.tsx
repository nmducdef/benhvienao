import ThemHoSoChiTietContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/ho-so-benh-an-chi-tiet/them-ho-so-chi-tiet/index.container'
import {
  CalendarOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
  FileTextOutlined,
  HomeOutlined,
  LeftOutlined,
  MedicineBoxOutlined,
  PhoneOutlined,
  PlusOutlined,
  RightOutlined,
  UserOutlined
} from '@ant-design/icons'
import { Button, Drawer, Empty, Modal, Spin, Typography } from 'antd'
import { useState } from 'react'

const { Text, Title } = Typography

interface Props {
  open: boolean
  onClose: () => void
  files?: any[]
  patientInfo?: any
  batchId: string
  onDelete?: (documentId: string) => void
}

const FILE_BASE_URL = import.meta.env.VITE_APP_API_PATIENT_DOCUMENT_URL

const buildFileUrl = (filePath: string) => {
  const index = filePath.indexOf('NEURONLink')
  if (index === -1) return ''
  return FILE_BASE_URL + filePath.substring(index).replace(/\\/g, '/')
}

const HoSoBenhAnChiTietView = ({ open, onClose, files = [], patientInfo, batchId, onDelete }: Props) => {
  const [previewModal, setPreviewModal] = useState<{ open: boolean; file: any | null; index: number }>({
    open: false,
    file: null,
    index: -1
  })
  const [previewLoading, setPreviewLoading] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)

  const handlePreview = (file: any, index: number) => {
    setPreviewLoading(true)
    setPreviewModal({ open: true, file, index })
    setTimeout(() => setPreviewLoading(false), 500)
  }

  const handleClosePreview = () => {
    setPreviewModal({ open: false, file: null, index: -1 })
    setPreviewLoading(false)
  }

  const handlePrevFile = () => {
    if (previewModal.index > 0) {
      const newIndex = previewModal.index - 1
      handlePreview(files[newIndex], newIndex)
    }
  }

  const handleNextFile = () => {
    if (previewModal.index < files.length - 1) {
      const newIndex = previewModal.index + 1
      handlePreview(files[newIndex], newIndex)
    }
  }

  const formatDate = (v: string) => (v ? new Date(v).toLocaleDateString('vi-VN') : '—')
  const calcAge = (dob: string) => (dob ? new Date().getFullYear() - new Date(dob).getFullYear() : '—')

  const renderPreview = () => {
    if (!previewModal.file) return null
    const url = buildFileUrl(previewModal.file.FilePath)
    const isPDF = previewModal.file.MimeType === 'application/pdf'
    const isImage = previewModal.file.MimeType?.startsWith('image/')

    if (previewLoading) {
      return (
        <div className='flex items-center justify-center w-full h-full'>
          <Spin size='large' />
        </div>
      )
    }

    if (isPDF) return <iframe src={url} className='w-full h-full border-0' />
    if (isImage)
      return (
        <div className='w-full h-full flex items-center justify-center bg-black'>
          <img src={url} className='max-w-full max-h-full object-contain' alt='preview' />
        </div>
      )

    return (
      <div className='flex flex-col items-center justify-center w-full h-full text-gray-500'>
        <FileTextOutlined className='text-6xl mb-4' />
        <Text strong>Không hỗ trợ xem trước</Text>
      </div>
    )
  }

  return (
    <>
      <Drawer open={open} onClose={onClose} width={560} closable={false} styles={{ body: { padding: 0 } }}>
        <div className='px-6 py-5 border-b border-gray-100'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center'>
                <MedicineBoxOutlined className='text-green-600 text-xl' />
              </div>
              <div>
                <Title level={5} className='!mb-0'>
                  Hồ sơ bệnh án
                </Title>
                <Text type='secondary' className='text-xs'>
                  Quản lý tài liệu bệnh nhân
                </Text>
              </div>
            </div>
            <Button type='text' onClick={onClose}>
              ✕
            </Button>
          </div>
        </div>

        <div className='px-6 py-5'>
          {patientInfo && (
            <div className='mb-6 p-4 bg-gray-50 rounded-xl border'>
              <div className='flex items-start gap-3 mb-4'>
                <div className='w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center'>
                  <UserOutlined className='text-white text-lg' />
                </div>
                <div className='flex-1'>
                  <div className='font-semibold'>{patientInfo.Patient_Name}</div>
                  <Text type='secondary' className='text-xs'>
                    Mã BN: {patientInfo.Patient_PID}
                  </Text>
                </div>
              </div>

              <div className='space-y-2 text-sm'>
                <div className='flex items-center gap-2'>
                  <CalendarOutlined className='text-gray-400' />
                  <Text strong>
                    {formatDate(patientInfo.DOB)} ({calcAge(patientInfo.DOB)} tuổi)
                  </Text>
                </div>
                <div className='flex items-center gap-2'>
                  <PhoneOutlined className='text-gray-400' />
                  <Text strong>{patientInfo.Patient_Telephone || '—'}</Text>
                </div>
                <div className='flex items-center gap-2'>
                  <HomeOutlined className='text-gray-400' />
                  <Text strong>{patientInfo.CenterName}</Text>
                </div>
              </div>
            </div>
          )}

          <div className='flex items-center justify-between mb-4'>
            <Text type='secondary' className='text-xs'>
              Tài liệu đính kèm ({files.length})
            </Text>
            <Button size='small' type='primary' icon={<PlusOutlined />} onClick={() => setUploadOpen(true)}>
              Thêm tài liệu
            </Button>
          </div>

          {files.length === 0 ? (
            <Empty />
          ) : (
            <div className='space-y-2'>
              {files.map((file, index) => (
                <div key={file.Document_ID} className='p-3 border rounded-lg'>
                  <div className='flex items-start gap-3'>
                    <FileTextOutlined className='text-blue-500 text-lg' />
                    <div className='flex-1 truncate'>
                      <div className='font-medium truncate'>{file.FileName}</div>
                      <Text type='secondary' className='text-xs'>
                        {(Number(file.FileSize) / 1024 / 1024).toFixed(2)} MB
                      </Text>
                    </div>
                  </div>

                  <div className='flex gap-2 mt-3'>
                    <Button size='small' icon={<EyeOutlined />} onClick={() => handlePreview(file, index)}>
                      Xem
                    </Button>
                    <Button
                      size='small'
                      icon={<DownloadOutlined />}
                      onClick={() => window.open(buildFileUrl(file.FilePath), '_blank')}
                    >
                      Tải
                    </Button>
                    <Button size='small' danger icon={<DeleteOutlined />} onClick={() => onDelete?.(file.Document_ID)}>
                      Xóa
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Drawer>

      <Modal
        className='[&_.ant-modal-container]:!p-2'
        centered
        open={previewModal.open}
        onCancel={handleClosePreview}
        width='100vw'
        style={{ top: 0, paddingBottom: 0, maxWidth: '98vw', padding: 0 }}
        styles={{
          body: {
            height: '88vh',
            padding: 0,
            margin: 0,
            borderRadius: 8,
            overflow: 'hidden'
          }
        }}
        closable
        footer={
          <div className='flex items-center justify-between px-4 py-2'>
            <div className='text-sm text-gray-600 flex-1'>
              {previewModal.index + 1} / {files.length} - {previewModal.file?.FileName}
            </div>
            <div className='flex gap-2 items-center'>
              <Button icon={<LeftOutlined />} onClick={handlePrevFile} disabled={previewModal.index === 0} size='small'>
                Trước
              </Button>
              <Button
                icon={<RightOutlined />}
                onClick={handleNextFile}
                disabled={previewModal.index === files.length - 1}
                size='small'
              >
                Sau
              </Button>
              <Button danger onClick={handleClosePreview} size='small'>
                Đóng
              </Button>
            </div>
          </div>
        }
      >
        {renderPreview()}
      </Modal>

      <ThemHoSoChiTietContainer open={uploadOpen} batchId={batchId} onClose={() => setUploadOpen(false)} />
    </>
  )
}

export default HoSoBenhAnChiTietView
