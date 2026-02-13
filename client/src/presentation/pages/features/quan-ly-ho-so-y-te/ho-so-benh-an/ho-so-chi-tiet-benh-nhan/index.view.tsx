import { useHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.context'
import {
  CloseOutlined,
  DownloadOutlined,
  EyeOutlined,
  FileImageOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FolderOutlined
} from '@ant-design/icons'
import { Button, Card, Collapse, Drawer, Image, Modal, Tag, Typography } from 'antd'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'

const { Text } = Typography

interface Props {
  open: boolean
  onClose: () => void
}

const HoSoChiTietBenhNhanView = ({ open, onClose }: Props) => {
  const { detailPatientDocument } = useHoSoBenhAnContext()
  const [drawerSize, setDrawerSize] = useState(900)
  const [previewModal, setPreviewModal] = useState<{
    visible: boolean
    url: string
    mimeType: string
    fileName: string
  }>({
    visible: false,
    url: '',
    mimeType: '',
    fileName: ''
  })

  const groupedFiles = useMemo(() => {
    const files = detailPatientDocument?.Files
    if (!files) return {}
    return files.reduce((acc: Record<string, any[]>, file: any) => {
      const type = file.DocumentType || 'other'
      if (!acc[type]) {
        acc[type] = []
      }
      acc[type].push(file)
      return acc
    }, {})
  }, [detailPatientDocument?.Files])

  const getFileUrl = (filePath: string) => {
    if (!filePath) return ''
    const cleanPath = filePath.replace(/^[A-Z]:[/\\]/i, '').replace(/\\/g, '/')
    const baseUrl = import.meta.env.VITE_APP_API_PATIENT_DOCUMENT_URL
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
    const normalizedPath = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath
    const finalUrl = `${normalizedBase}${normalizedPath}`
    console.log(finalUrl)
    return finalUrl
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  // ✅ Check loại file dựa vào MimeType
  const isImage = (mimeType: string) => mimeType?.startsWith('image/')
  const isPDF = (mimeType: string) => mimeType === 'application/pdf'
  const isWord = (mimeType: string) =>
    mimeType === 'application/msword' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  const isExcel = (mimeType: string) =>
    mimeType === 'application/vnd.ms-excel' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

  // ✅ Lấy icon theo MimeType
  const getFileIcon = (mimeType: string) => {
    if (isPDF(mimeType)) return <FilePdfOutlined className='text-red-500 text-4xl' />
    if (isWord(mimeType)) return <FileWordOutlined className='text-blue-500 text-4xl' />
    if (isExcel(mimeType)) return <FileExcelOutlined className='text-green-500 text-4xl' />
    return <FileImageOutlined className='text-gray-400 text-4xl' />
  }

  // ✅ Lấy màu background theo MimeType
  const getFileBackground = (mimeType: string) => {
    if (isPDF(mimeType)) return 'from-red-50 to-red-100'
    if (isWord(mimeType)) return 'from-blue-50 to-blue-100'
    if (isExcel(mimeType)) return 'from-green-50 to-green-100'
    return 'from-gray-50 to-gray-100'
  }

  // ✅ Xem trước file
  const handlePreview = (file: any) => {
    const fileUrl = getFileUrl(file.FilePath)
    setPreviewModal({
      visible: true,
      url: fileUrl,
      mimeType: file.MimeType,
      fileName: file.FileName
    })
  }

  const documentTypeLabels: Record<string, { label: string; color: string }> = {
    expense_document: { label: 'Chứng từ chi phí', color: 'orange' },
    medical_record: { label: 'Hồ sơ y tế', color: 'blue' },
    prescription: { label: 'Đơn thuốc', color: 'green' },
    test_result: { label: 'Kết quả xét nghiệm', color: 'purple' },
    imaging: { label: 'Hình ảnh chẩn đoán', color: 'cyan' },
    other: { label: 'Khác', color: 'default' }
  }

  if (!detailPatientDocument) {
    return null
  }

  return (
    <>
      <Drawer
        title={
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center'>
              <EyeOutlined className='text-blue-600 text-lg' />
            </div>
            <div>
              <div className='font-semibold text-base text-gray-800'>Chi tiết hồ sơ bệnh án</div>
              <div className='text-xs text-gray-500'>{detailPatientDocument.BatchID}</div>
            </div>
          </div>
        }
        placement='right'
        onClose={onClose}
        open={open}
        size={drawerSize}
        closeIcon={<CloseOutlined />}
        resizable={{
          onResize: (newSize) => setDrawerSize(newSize)
        }}
      >
        <div className='space-y-4'>
          <Card size='small' title='Thông tin chung'>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <Text type='secondary'>Bệnh nhân:</Text>
                <Text strong>{detailPatientDocument.Patient_Name}</Text>
              </div>
              <div className='flex justify-between'>
                <Text type='secondary'>Mã BN:</Text>
                <Text>{detailPatientDocument.Patient_PID}</Text>
              </div>
              <div className='flex justify-between'>
                <Text type='secondary'>SĐT:</Text>
                <Text>{detailPatientDocument.Patient_Telephone}</Text>
              </div>
              <div className='flex justify-between'>
                <Text type='secondary'>Tiêu đề:</Text>
                <Text>{detailPatientDocument.Title}</Text>
              </div>
              {detailPatientDocument.Description && (
                <div className='flex justify-between'>
                  <Text type='secondary'>Mô tả:</Text>
                  <Text>{detailPatientDocument.Description}</Text>
                </div>
              )}
              <div className='flex justify-between'>
                <Text type='secondary'>Ngày khám:</Text>
                <Text>{dayjs(detailPatientDocument.VisitDate).format('DD/MM/YYYY')}</Text>
              </div>
              <div className='flex justify-between'>
                <Text type='secondary'>Ngày tạo:</Text>
                <Text>{dayjs(detailPatientDocument.CreatedAt).format('DD/MM/YYYY HH:mm')}</Text>
              </div>
            </div>
          </Card>

          <Card
            size='small'
            title={
              <div className='flex items-center justify-between'>
                <span>Danh sách file ({detailPatientDocument.Files?.length || 0})</span>
                <Tag color='blue'>{formatFileSize(detailPatientDocument.TotalSize || 0)}</Tag>
              </div>
            }
          >
            {Object.keys(groupedFiles).length > 0 ? (
              <Collapse
                defaultActiveKey={Object.keys(groupedFiles)}
                size='small'
                className='[&_.ant-collapse-header]:!py-2'
              >
                {Object.entries(groupedFiles).map(([docType, files]) => {
                  const typeConfig = documentTypeLabels[docType] || documentTypeLabels.other
                  const totalSize = (files as any).reduce((sum: any, file: any) => sum + Number(file.FileSize || 0), 0)

                  return (
                    <Collapse.Panel
                      key={docType}
                      header={
                        <div className='flex items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <FolderOutlined className='text-base' />
                            <span className='font-medium'>{typeConfig.label}</span>
                            <Tag color={typeConfig.color} className='!m-0'>
                              {(files as any).length} file
                            </Tag>
                          </div>
                          <span className='text-xs text-gray-500'>{formatFileSize(totalSize)}</span>
                        </div>
                      }
                    >
                      <div className='grid grid-cols-4 gap-3'>
                        {(files as any).map((file: any, index: number) => {
                          const fileUrl = getFileUrl(file.FilePath)

                          return (
                            <Card key={file.Document_ID || index} size='small' className='bg-gray-50'>
                              <div className='space-y-2'>
                                {/* ✅ Hiển thị ảnh */}
                                {isImage(file.MimeType) && (
                                  <div
                                    className='border border-gray-200 rounded overflow-hidden bg-white cursor-pointer hover:opacity-90 transition-opacity'
                                    onClick={() => handlePreview(file)}
                                  >
                                    <Image
                                      src={fileUrl}
                                      alt={file.FileName}
                                      className='w-full'
                                      style={{ height: '150px', objectFit: 'cover' }}
                                      preview={false}
                                      fallback='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
                                    />
                                  </div>
                                )}

                                {/* ✅ Hiển thị PDF, Word, Excel */}
                                {!isImage(file.MimeType) && (
                                  <div
                                    className={`h-[150px] bg-gradient-to-br ${getFileBackground(file.MimeType)} rounded flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow`}
                                    onClick={() => handlePreview(file)}
                                  >
                                    {getFileIcon(file.MimeType)}
                                    <div className='text-xs text-gray-600 mt-2 font-medium'>
                                      {file.FileExtension?.toUpperCase()}
                                    </div>
                                  </div>
                                )}

                                <div className='space-y-1'>
                                  <div className='text-xs font-medium truncate' title={file.FileName}>
                                    {file.FileName}
                                  </div>
                                  <div className='flex items-center justify-between text-[10px] text-gray-500'>
                                    <Tag className='!text-[10px] !py-0'>{file.FileExtension}</Tag>
                                    <span>{formatFileSize(file.FileSize)}</span>
                                  </div>

                                  {/* ✅ Nút Xem và Tải */}
                                  <div className='flex gap-1'>
                                    <Button
                                      size='small'
                                      icon={<EyeOutlined />}
                                      onClick={() => handlePreview(file)}
                                      className='flex-1 !h-6 !text-[10px]'
                                    >
                                      Xem
                                    </Button>
                                    <Button
                                      size='small'
                                      type='primary'
                                      icon={<DownloadOutlined />}
                                      href={fileUrl}
                                      download={file.FileName}
                                      target='_blank'
                                      className='flex-1 !h-6 !text-[10px]'
                                    >
                                      Tải
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </Card>
                          )
                        })}
                      </div>
                    </Collapse.Panel>
                  )
                })}
              </Collapse>
            ) : (
              <div className='text-center py-8 text-gray-400'>
                <FileImageOutlined className='text-4xl mb-2' />
                <div>Không có file nào</div>
              </div>
            )}
          </Card>
        </div>
      </Drawer>

      {/* ✅ Modal xem trước */}
      <Modal
        title={
          <div className='flex items-center gap-2'>
            {getFileIcon(previewModal.mimeType)}
            <span className='ml-2'>{previewModal.fileName}</span>
          </div>
        }
        open={previewModal.visible}
        onCancel={() => setPreviewModal({ visible: false, url: '', mimeType: '', fileName: '' })}
        width='90%'
        style={{ top: 20 }}
        footer={[
          <Button
            key='download'
            type='primary'
            icon={<DownloadOutlined />}
            href={previewModal.url}
            download={previewModal.fileName}
            target='_blank'
          >
            Tải xuống
          </Button>,
          <Button key='close' onClick={() => setPreviewModal({ visible: false, url: '', mimeType: '', fileName: '' })}>
            Đóng
          </Button>
        ]}
      >
        <div className='w-full' style={{ height: 'calc(100vh - 200px)' }}>
          {/* ✅ Hiển thị ảnh */}
          {isImage(previewModal.mimeType) && (
            <Image src={previewModal.url} alt={previewModal.fileName} className='w-full h-full object-contain' />
          )}

          {/* ✅ Hiển thị PDF */}
          {isPDF(previewModal.mimeType) && (
            <iframe src={previewModal.url} className='w-full h-full border-0' title={previewModal.fileName} />
          )}

          {/* ✅ Hiển thị Word */}
          {isWord(previewModal.mimeType) && (
            <iframe
              src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(previewModal.url)}`}
              className='w-full h-full border-0'
              title={previewModal.fileName}
            />
          )}

          {/* ✅ Hiển thị Excel */}
          {isExcel(previewModal.mimeType) && (
            <iframe
              src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(previewModal.url)}`}
              className='w-full h-full border-0'
              title={previewModal.fileName}
            />
          )}

          {/* ✅ File khác không hỗ trợ */}
          {!isImage(previewModal.mimeType) &&
            !isPDF(previewModal.mimeType) &&
            !isWord(previewModal.mimeType) &&
            !isExcel(previewModal.mimeType) && (
              <div className='flex flex-col items-center justify-center h-full text-gray-400'>
                <FileImageOutlined className='text-6xl mb-4' />
                <p className='text-lg mb-4'>Không hỗ trợ xem trước loại file này</p>
                <Button
                  type='primary'
                  size='large'
                  icon={<DownloadOutlined />}
                  href={previewModal.url}
                  download={previewModal.fileName}
                  target='_blank'
                >
                  Tải xuống để xem
                </Button>
              </div>
            )}
        </div>
      </Modal>
    </>
  )
}

export default HoSoChiTietBenhNhanView
