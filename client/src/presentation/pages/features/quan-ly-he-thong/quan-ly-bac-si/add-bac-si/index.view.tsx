import { useState } from 'react'
import { Button, Modal, Form, Input, Select } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useIsMobile } from '@/presentation/hooks/useMobile'

interface Props {
  centerOptions?: any[]
  onSubmit: (values: any) => void
}

const AddBacSiView = (props: Props) => {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()
  const isMobile = useIsMobile()

  const handleSubmit = async () => {
    const values = await form.validateFields()
    props.onSubmit({
      ...values,
      centerId: Number(values.centerId)
    })
    setOpen(false)
    form.resetFields()
  }

  return (
    <>
      <Button
        type='primary'
        size='middle'
        icon={<PlusOutlined />}
        className='bg-[#2A3A5E] hover:!bg-[#2A3A5E] [&>span]:!p-0'
        onClick={() => setOpen(true)}
      >
        <span className='hidden sm:inline'>Thêm bác sĩ</span>
      </Button>

      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleSubmit}
        okText='Lưu'
        cancelText='Hủy'
        width={isMobile ? '100%' : 520}
        style={isMobile ? { top: 0 } : undefined}
        title='Thêm bác sĩ'
        centered
      >
        <Form form={form} layout='vertical' requiredMark={false}>
          <Form.Item name='username' label='Tên đăng nhập' rules={[{ required: true }, { max: 50 }]}>
            <Input placeholder='Nhập tên đăng nhập' />
          </Form.Item>

          <Form.Item name='password' label='Mật khẩu' rules={[{ required: true }, { max: 255 }]}>
            <Input.Password placeholder='Nhập mật khẩu' />
          </Form.Item>

          <Form.Item name='fullName' label='Họ tên' rules={[{ required: true }, { max: 150 }]}>
            <Input placeholder='Nhập họ và tên bác sĩ' />
          </Form.Item>

          <Form.Item name='doctorCode' label='Mã bác sĩ' rules={[{ max: 50 }]}>
            <Input placeholder='Nhập mã bác sĩ (nếu có)' />
          </Form.Item>

          <Form.Item name='phone' label='Số điện thoại' rules={[{ max: 20 }]}>
            <Input placeholder='Nhập số điện thoại' />
          </Form.Item>

          <Form.Item name='email' label='Email' rules={[{ type: 'email' }, { max: 100 }]}>
            <Input placeholder='Nhập địa chỉ email' />
          </Form.Item>

          <Form.Item name='centerId' label='Center ID' rules={[{ required: true }]}>
            <Select options={props.centerOptions} placeholder='Chọn trung tâm' />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddBacSiView
