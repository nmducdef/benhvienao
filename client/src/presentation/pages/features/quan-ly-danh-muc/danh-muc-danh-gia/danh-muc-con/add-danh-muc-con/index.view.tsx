import { Button, Form, Input, InputNumber, Modal, Select } from 'antd'
import { useState } from 'react'
import type { CreateAssessmentSubcategoryRequest } from '@/domain/model/Assessment'

interface Props {
  categoryOptions?: any[]
  onSubmit?: (values: CreateAssessmentSubcategoryRequest) => void
  isPendingCreate?: boolean
}

const AddDanhMucConView = (props: Props) => {
  const { categoryOptions, onSubmit, isPendingCreate } = props
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      onSubmit?.(values)
    } catch (error) {
      console.log('Validation failed:', error)
    }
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
        onClick={() => setIsModalOpen(true)}
      >
        Thêm mới
      </Button>

      <Modal
        title='Thêm danh mục con'
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText='Lưu'
        cancelText='Hủy'
        width={500}
        centered={true}
        confirmLoading={isPendingCreate}
      >
        <Form form={form} layout='vertical' initialValues={{ isActive: true, displayOrder: 0 }}>
          <Form.Item
            label='Danh mục cha'
            name='categoryId'
            rules={[{ required: true, message: 'Vui lòng chọn danh mục cha!' }]}
          >
            <Select placeholder='Chọn danh mục cha' options={categoryOptions} />
          </Form.Item>

          <Form.Item
            label='Tên danh mục con'
            name='subcategoryName'
            rules={[{ required: true, message: 'Vui lòng nhập tên danh mục con!' }]}
          >
            <Input placeholder='Nhập tên danh mục con' />
          </Form.Item>

          <Form.Item label='Tên tiếng Anh' name='subcategoryNameEn'>
            <Input placeholder='Nhập tên tiếng Anh' />
          </Form.Item>

          <Form.Item label='Mô tả' name='description'>
            <Input.TextArea rows={3} placeholder='Nhập mô tả' />
          </Form.Item>

          <Form.Item label='Đơn vị đo' name='measurementUnit'>
            <Input placeholder='Nhập đơn vị đo (VD: điểm, %)' />
          </Form.Item>

          <Form.Item label='Thứ tự hiển thị' name='displayOrder'>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default AddDanhMucConView
