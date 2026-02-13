import { Button, Modal, Form, Select, Row, Col, DatePicker, Input, Upload } from 'antd'
import { PlusOutlined, UploadOutlined } from '@ant-design/icons'
import { useState } from 'react'
import dayjs from 'dayjs'

interface Props {
  centerOptions?: any[]
  patientOptions?: any[]
  onCenterChange?: (centerId: number) => void
  patientLoading?: boolean
  onSubmit?: (payload: any) => void
}

const ThemHoSoBenhAnView = ({
  centerOptions = [],
  patientOptions = [],
  onCenterChange,
  patientLoading,
  onSubmit
}: Props) => {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const handleSubmit = (values: any) => {
    const payload = {
      centerId: values.centerId,
      patientId: values.patientId,
      title: values.title,
      description: values.description,
      visitDate: values.visitDate ? dayjs(values.visitDate).format('YYYY-MM-DD') : null,
      files: values.files?.fileList || []
    }

    onSubmit?.(payload)
    form.resetFields()
    setOpen(false)
  }

  return (
    <>
      <Button
        type='primary'
        icon={<PlusOutlined />}
        onClick={() => setOpen(true)}
        className='flex !border-none bg-[#495470] text-white hover:!bg-[#495470] hover:!text-white items-center gap-1'
      >
        <span className='hidden sm:inline'>Thêm hồ sơ bệnh án</span>
      </Button>

      <Modal title='Thêm hồ sơ bệnh án' open={open} onCancel={() => setOpen(false)} footer={null} width={800} centered>
        <div className='p-4'>
          <Form form={form} layout='vertical' onFinish={handleSubmit}>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label='Trung tâm'
                  name='centerId'
                  rules={[{ required: true, message: 'Vui lòng chọn trung tâm' }]}
                >
                  <Select
                    placeholder='Chọn trung tâm'
                    allowClear
                    showSearch
                    options={centerOptions}
                    onChange={(value) => {
                      onCenterChange?.(value)
                      form.setFieldsValue({ patientId: undefined })
                    }}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label='Bệnh nhân'
                  name='patientId'
                  rules={[{ required: true, message: 'Vui lòng chọn bệnh nhân' }]}
                >
                  <Select
                    placeholder='Chọn bệnh nhân'
                    allowClear
                    showSearch
                    options={patientOptions}
                    loading={patientLoading}
                    disabled={!patientOptions.length}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} md={16}>
                <Form.Item label='Tiêu đề' name='title' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
                  <Input placeholder='Nhập tiêu đề hồ sơ bệnh án' />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  label='Ngày khám'
                  name='visitDate'
                  rules={[{ required: true, message: 'Vui lòng chọn ngày khám' }]}
                >
                  <DatePicker className='w-full' format='DD/MM/YYYY' />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label='Mô tả' name='description'>
              <Input.TextArea rows={4} placeholder='Nhập mô tả chi tiết' />
            </Form.Item>

            <Form.Item label='Tài liệu đính kèm' name='files'>
              <Upload multiple beforeUpload={() => false} accept='image/*,application/pdf' listType='picture'>
                <Button icon={<UploadOutlined />}>Chọn file</Button>
              </Upload>
            </Form.Item>

            <div className='flex justify-end gap-2 mt-4'>
              <Button onClick={() => setOpen(false)}>Hủy</Button>
              <Button type='primary' htmlType='submit'>
                Lưu
              </Button>
            </div>
          </Form>
        </div>
      </Modal>
    </>
  )
}

export default ThemHoSoBenhAnView
