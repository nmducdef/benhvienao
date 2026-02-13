import { useEffect } from 'react'
import { Modal, Form, Input } from 'antd'
import { useIsMobile } from '@/presentation/hooks/useMobile'
import type { DetailDoctorResponse, UpdateDoctorRequest } from '@/domain/model/Doctor'

interface Props {
  open: boolean
  onClose: () => void
  initialValues?: DetailDoctorResponse
  onSubmit: (values: UpdateDoctorRequest) => void
  isPedingUpdate?: boolean
}

const EditBacSiView = (props: Props) => {
  const [form] = Form.useForm<UpdateDoctorRequest>()
  const isMobile = useIsMobile()

  useEffect(() => {
    if (props.open && props.initialValues) {
      form.setFieldsValue(props.initialValues)
    }
  }, [props.open, props.initialValues])

  const handleSubmit = async () => {
    const values = await form.validateFields()
    props.onSubmit(values)
    form.resetFields()
    props.onClose()
  }

  return (
    <Modal
      open={props.open}
      onCancel={props.onClose}
      onOk={handleSubmit}
      okText='Lưu'
      cancelText='Hủy'
      width={isMobile ? '100%' : 520}
      style={isMobile ? { top: 0 } : undefined}
      title='Cập nhật bác sĩ'
      loading={props.isPedingUpdate}
      centered
    >
      <Form form={form} layout='vertical' requiredMark={false}>
        <Form.Item name='fullName' label='Họ tên' rules={[{ required: true }, { max: 150 }]}>
          <Input placeholder='Nhập họ và tên bác sĩ' />
        </Form.Item>

        <Form.Item name='doctorCode' label='Mã bác sĩ' rules={[{ max: 50 }]}>
          <Input placeholder='Nhập mã bác sĩ' />
        </Form.Item>

        <Form.Item name='phone' label='Số điện thoại' rules={[{ max: 20 }]}>
          <Input placeholder='Nhập số điện thoại' />
        </Form.Item>

        <Form.Item name='email' label='Email' rules={[{ type: 'email' }, { max: 100 }]}>
          <Input placeholder='Nhập địa chỉ email' />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default EditBacSiView
