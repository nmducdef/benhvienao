import { Modal, Upload, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useState } from 'react'
import type { UploadProps } from 'antd'

const { Text } = Typography

interface Props {
  open: boolean
  loading?: boolean
  onClose: () => void
  onSubmit: (files: any[]) => void
}

const ThemHoSoChiTietView = ({ open, loading = false, onClose, onSubmit }: Props) => {
  const [fileList, setFileList] = useState<any[]>([])

  const uploadProps: UploadProps = {
    multiple: true,
    beforeUpload: () => false,
    fileList,
    onChange: ({ fileList }) => setFileList(fileList),
    accept: '.pdf,.png,.jpg,.jpeg,.gif'
  }

  const handleOk = () => {
    onSubmit(fileList)
    setFileList([])
  }

  const handleCancel = () => {
    setFileList([])
    onClose()
  }

  return (
    <Modal
      open={open}
      title='Thêm tài liệu vào hồ sơ'
      onCancel={handleCancel}
      onOk={handleOk}
      confirmLoading={loading}
      okText='Upload'
      cancelText='Hủy'
    >
      <Upload.Dragger {...uploadProps}>
        <p className='ant-upload-drag-icon'>
          <PlusOutlined />
        </p>
        <p className='text-sm font-medium'>Kéo thả file hoặc click để chọn</p>
        <Text type='secondary' className='text-xs'>
          Hỗ trợ PDF, JPG, PNG, GIF
        </Text>
      </Upload.Dragger>
    </Modal>
  )
}

export default ThemHoSoChiTietView
