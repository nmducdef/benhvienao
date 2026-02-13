import { Button, Form, Input, InputNumber, Modal } from 'antd'
import { useState } from 'react'

interface Props {
  onSubmit: (values: any) => void
  isPending?: boolean
}

const AddDanhMucChaView = (props: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()

  const handleOk = async () => {
    const values = await form.validateFields()
    await props.onSubmit(values)
    form.resetFields()
    setIsModalOpen(false)
  }

  const handleCancel = () => {
    form.resetFields()
    setIsModalOpen(false)
  }

  return (
    <div>
      <Button
        className='!border-none bg-blue-600 text-white hover:!bg-blue-700 hover:!text-white'
        size='small'
        disabled={props.isPending}
        onClick={() => setIsModalOpen(true)}
      >
        Thêm mới
      </Button>

      <Modal
        title='Thêm danh mục'
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText='Lưu'
        cancelText='Hủy'
        okButtonProps={{
          loading: props.isPending,
          disabled: props.isPending
        }}
        cancelButtonProps={{
          disabled: props.isPending
        }}
        width={500}
      >
        <Form form={form} layout='vertical' initialValues={{ isActive: true, displayOrder: 0 }}>
          <Form.Item
            label='Tên danh mục'
            name='categoryName'
            rules={[{ required: true, message: 'Vui lòng nhập tên danh mục!' }]}
          >
            <Input placeholder='Nhập tên danh mục' />
          </Form.Item>

          <Form.Item label='Tên tiếng Anh' name='categoryNameEn'>
            <Input placeholder='Nhập tên tiếng Anh' />
          </Form.Item>

          <Form.Item label='Mô tả' name='description'>
            <Input.TextArea rows={3} placeholder='Nhập mô tả' />
          </Form.Item>

          <Form.Item label='Thứ tự hiển thị' name='displayOrder'>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default AddDanhMucChaView
