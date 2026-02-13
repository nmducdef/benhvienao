import { TrainingType, type CreateTrainingCategoryRequest } from '@/domain/model/Training'
import { Button, Form, Input, InputNumber, Modal, Select, Switch, Upload } from 'antd'
import { useState } from 'react'

interface AddDanhMucHuanLuyenViewProps {
  onSubmit: (data: CreateTrainingCategoryRequest) => void
  isPending?: boolean
}

const AddDanhMucHuanLuyenView = ({ onSubmit, isPending }: AddDanhMucHuanLuyenViewProps) => {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm<CreateTrainingCategoryRequest>()
  const [imagePreview, setImagePreview] = useState<string>('')

  const handleBeforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/')
    if (!isImage) {
      console.error('Chỉ được upload file ảnh!')
      return false
    }
    const isLt5M = file.size / 1024 / 1024 < 5
    if (!isLt5M) {
      console.error('Ảnh phải nhỏ hơn 5MB!')
      return false
    }
    return false
  }

  const handleUpload = (info: any) => {
    const file = info.file.originFileObj || info.file
    const reader = new FileReader()
    reader.onload = (e) => setImagePreview(e.target?.result as string)
    reader.readAsDataURL(file)
    form.setFieldsValue({ image: file })
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      onSubmit(values)
      setOpen(false)
      form.resetFields()
      setImagePreview('')
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }

  const handleCancel = () => {
    setOpen(false)
    form.resetFields()
    setImagePreview('')
  }

  return (
    <div>
      <Button
        className='!border-none bg-blue-600 text-white hover:!bg-blue-700 hover:!text-white'
        onClick={() => setOpen(true)}
      >
        Thêm mới
      </Button>

      <Modal
        title='Thêm danh mục huấn luyện'
        open={open}
        onCancel={handleCancel}
        onOk={handleSubmit}
        okText='Lưu'
        cancelText='Hủy'
        centered
        width={600}
        confirmLoading={isPending}
      >
        <Form form={form} layout='vertical' initialValues={{ isActive: true }}>
          <div className='flex justify-center mb-6'>
            <Form.Item name='image' className='!mb-0'>
              <Upload beforeUpload={handleBeforeUpload} onChange={handleUpload} showUploadList={false} accept='image/*'>
                <div className='relative group cursor-pointer'>
                  {imagePreview ? (
                    <div className='relative w-40 h-40 rounded-lg overflow-hidden border-4 border-gray-200 hover:border-blue-400 transition-all duration-300'>
                      <img src={imagePreview} alt='Preview' className='w-full h-full object-cover' />
                      <div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center'>
                        <span className='text-white opacity-0 group-hover:opacity-100 text-sm font-medium'>
                          Đổi ảnh
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className='w-40 h-40 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-500 bg-gray-50 hover:bg-blue-50 transition-all duration-300 flex flex-col items-center justify-center gap-2'>
                      <svg
                        className='w-8 h-8 text-gray-400 group-hover:text-blue-500 transition-colors'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M12 6v6m0 0v6m0-6h6m-6 0H6'
                        />
                      </svg>
                      <span className='text-sm text-gray-500 group-hover:text-blue-600 font-medium'>Tải ảnh lên</span>
                    </div>
                  )}
                </div>
              </Upload>
            </Form.Item>
          </div>

          <Form.Item
            label='Tên danh mục (VI)'
            name='categoryName'
            rules={[{ required: true, message: 'Vui lòng nhập tên danh mục' }]}
          >
            <Input placeholder='Đào tạo cơ bản' />
          </Form.Item>

          <Form.Item label='Tên danh mục (EN)' name='categoryNameEn'>
            <Input placeholder='Basic Training' />
          </Form.Item>

          <Form.Item
            label='Loại đào tạo'
            name='trainingType'
            rules={[{ required: true, message: 'Vui lòng chọn loại đào tạo' }]}
          >
            <Select
              placeholder='Chọn loại'
              options={[
                { label: 'Cơ bản', value: TrainingType.BASIC },
                { label: 'Chuyên sâu', value: TrainingType.SPECIAL }
              ]}
            />
          </Form.Item>

          <Form.Item label='Mô tả' name='description'>
            <Input.TextArea rows={3} placeholder='Nhập mô tả...' />
          </Form.Item>

          <div className='grid grid-cols-2 gap-4'>
            <Form.Item label='Thứ tự hiển thị' name='displayOrder'>
              <InputNumber min={1} className='w-full' placeholder='1' />
            </Form.Item>

            <Form.Item label='Kích hoạt' name='isActive' valuePropName='checked'>
              <Switch className='mt-1' />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  )
}

export default AddDanhMucHuanLuyenView
