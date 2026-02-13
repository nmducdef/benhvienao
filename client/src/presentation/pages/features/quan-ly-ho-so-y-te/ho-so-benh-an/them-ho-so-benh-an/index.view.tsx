import { Modal, Form, Input, DatePicker, Upload, Button, message, Image, Select } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import React, { useState } from 'react'
import type { UploadFile } from 'antd'
import dayjs from 'dayjs'

interface Props {
  open: boolean
  onClose: () => void
  onSubmit: (data: FormSubmitData) => void
  isPending: boolean
  centerOptions?: { value: number; label: string }[]
  patientOptions?: { value: number; label: string }[]
  onCenterChange: (centerId: number) => void
  loadingCenters?: boolean
  loadingPatients?: boolean
}

export interface FormValues {
  Patient_ID: number
  CenterID: number
  DocumentType: string
  Title: string
  Description: string
  VisitDate: dayjs.Dayjs
}

export interface FormSubmitData {
  Patient_ID: number
  CenterID: number
  DocumentType: string
  Title: string
  Description: string
  VisitDate: string
  files: File[]
}

const ThemHoSoBenhAnView: React.FC<Props> = ({
  open,
  onClose,
  onSubmit,
  isPending,
  centerOptions = [],
  patientOptions = [],
  onCenterChange,
  loadingCenters = false,
  loadingPatients = false
}) => {
  const [form] = Form.useForm<FormValues>()
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewImage, setPreviewImage] = useState('')

  const handleSubmit = (values: FormValues) => {
    if (fileList.length === 0) {
      message.error('Vui lòng chọn ít nhất một file!')
      return
    }

    const submitData: FormSubmitData = {
      Patient_ID: values.Patient_ID,
      CenterID: values.CenterID,
      DocumentType: values.DocumentType,
      Title: values.Title,
      Description: values.Description,
      VisitDate: values.VisitDate.format('YYYY-MM-DD'),
      files: fileList.map((file) => file.originFileObj as File)
    }

    onSubmit(submitData)
  }

  const handleCancel = () => {
    form.resetFields()
    setFileList([])
    onClose()
  }

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File)
    }
    setPreviewImage(file.url || (file.preview as string))
    setPreviewOpen(true)
  }

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })

  const handleRemove = (file: UploadFile) => {
    setFileList(fileList.filter((item) => item.uid !== file.uid))
  }

  const handleCenterChange = (centerId: number) => {
    form.setFieldValue('Patient_ID', undefined)
    onCenterChange(centerId)
  }

  const handleSuccess = () => {
    form.resetFields()
    setFileList([])
  }

  React.useEffect(() => {
    if (!open) {
      handleSuccess()
    }
  }, [open])

  return (
    <>
      <Modal title='Thêm Hồ Sơ Bệnh Án' open={open} onCancel={handleCancel} footer={null} width={800} centered>
        <Form
          form={form}
          layout='vertical'
          onFinish={handleSubmit}
          initialValues={{
            DocumentType: 'medical_record'
          }}
        >
          <Form.Item
            label='Trung tâm'
            name='CenterID'
            rules={[{ required: true, message: 'Vui lòng chọn trung tâm!' }]}
          >
            <Select
              placeholder='Chọn trung tâm'
              options={centerOptions}
              onChange={handleCenterChange}
              disabled={isPending || loadingCenters}
              loading={loadingCenters}
              showSearch
              filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
            />
          </Form.Item>

          <Form.Item
            label='Bệnh nhân'
            name='Patient_ID'
            rules={[{ required: true, message: 'Vui lòng chọn bệnh nhân!' }]}
          >
            <Select
              placeholder='Chọn bệnh nhân'
              options={patientOptions}
              disabled={isPending || loadingPatients || !form.getFieldValue('CenterID')}
              loading={loadingPatients}
              showSearch
              filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
            />
          </Form.Item>

          <Form.Item
            label='Loại tài liệu'
            name='DocumentType'
            rules={[{ required: true, message: 'Vui lòng nhập loại tài liệu!' }]}
          >
            <Input placeholder='Nhập loại tài liệu' disabled={isPending} />
          </Form.Item>

          <Form.Item label='Tiêu đề' name='Title' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
            <Input placeholder='Nhập tiêu đề' disabled={isPending} />
          </Form.Item>

          <Form.Item label='Mô tả' name='Description' rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}>
            <Input.TextArea rows={3} placeholder='Nhập mô tả' disabled={isPending} />
          </Form.Item>

          <Form.Item
            label='Ngày khám'
            name='VisitDate'
            rules={[{ required: true, message: 'Vui lòng chọn ngày khám!' }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format='DD/MM/YYYY'
              placeholder='Chọn ngày khám'
              disabled={isPending}
            />
          </Form.Item>

          <Form.Item label='Tệp đính kèm' required>
            <Upload
              listType='picture-card'
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
              beforeUpload={() => false}
              onPreview={handlePreview}
              onRemove={handleRemove}
              multiple
              disabled={isPending}
            >
              {fileList.length >= 8 ? null : (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Chọn file</div>
                </div>
              )}
            </Upload>
            <div style={{ marginTop: 8, color: '#999' }}>Đã chọn {fileList.length} file</div>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Button onClick={handleCancel} style={{ marginRight: 8 }} disabled={isPending}>
              Hủy
            </Button>
            <Button type='primary' htmlType='submit' loading={isPending}>
              Lưu
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Image
        width={200}
        style={{ display: 'none' }}
        preview={{
          visible: previewOpen,
          src: previewImage,
          onVisibleChange: (visible) => setPreviewOpen(visible)
        }}
      />
    </>
  )
}

export default ThemHoSoBenhAnView
