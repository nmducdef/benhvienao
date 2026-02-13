import type { UserByIdResponse } from '@/domain/model/User'
import { Form, Input, Modal, Select } from 'antd'
import { useEffect } from 'react'

interface Props {
  open?: boolean
  onCancel?: () => void
  onSubmit?: (values: any) => void
  loading?: boolean
  record?: UserByIdResponse
  centers?: {
    CenterID: number
    CenterName: string
  }[]
}

const EditUserView = ({ open = false, onCancel, onSubmit, loading = false, record, centers }: Props) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (open && record && centers && centers.length > 0) {
      form.setFieldsValue({
        username: record.Username,
        password: '******',
        fullName: record.FullName,
        phone: record.Phone,
        email: record.Email,
        centerId: record.CenterID ?? undefined
      })
    }
  }, [record, centers, open, form])

  useEffect(() => {
    if (!open) {
      form.resetFields()
    }
  }, [open])

  return (
    <Modal
      title='Sửa người dùng'
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      okText='Lưu'
      cancelText='Hủy'
      confirmLoading={loading}
      maskClosable={!loading}
      closable={!loading}
      width={600}
    >
      <Form form={form} layout='vertical' onFinish={onSubmit}>
        <Form.Item label='Tên đăng nhập' name='username' rules={[{ required: true }, { max: 50 }]}>
          <Input disabled />
        </Form.Item>

        <Form.Item label='Mật khẩu' name='password'>
          <Input.Password disabled />
        </Form.Item>

        <Form.Item label='Họ và tên' name='fullName' rules={[{ max: 150 }]}>
          <Input placeholder='Nguyễn Văn A' />
        </Form.Item>

        <Form.Item
          label='Số điện thoại'
          name='phone'
          rules={[{ pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại phải có 10-11 chữ số' }]}
        >
          <Input placeholder='0901234567' />
        </Form.Item>

        <Form.Item label='Email' name='email' rules={[{ type: 'email', message: 'Email không hợp lệ' }, { max: 100 }]}>
          <Input placeholder='user@example.com' />
        </Form.Item>

        <Form.Item label='Trung tâm' name='centerId'>
          <Select placeholder='Chọn trung tâm' allowClear>
            {centers?.map((center) => (
              <Select.Option key={center.CenterID} value={center.CenterID}>
                {center.CenterName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default EditUserView
