import { TrainingType, type UpdateTrainingCategoryRequest } from '@/domain/model/Training'
import { Form, Input, InputNumber, Modal, Select, Switch, Upload } from 'antd'
import { useEffect } from 'react'

interface EditDanhMucHuanLuyenViewProps {
  open: boolean
  onClose: () => void
  isPending?: boolean
  categoryData?: any
  onSubmit: (values: UpdateTrainingCategoryRequest) => void
}

const EditDanhMucHuanLuyenView = ({
  open,
  onClose,
  isPending,
  categoryData,
  onSubmit
}: EditDanhMucHuanLuyenViewProps) => {
  const [form] = Form.useForm<UpdateTrainingCategoryRequest>()
  const imageFile = Form.useWatch('image', form)
  const imagePreview = imageFile instanceof File ? URL.createObjectURL(imageFile) : categoryData?.imageBase64 || ''

  useEffect(() => {
    if (!open || !categoryData) return

    form.setFieldsValue({
      categoryName: categoryData.categoryName,
      categoryNameEn: categoryData.categoryNameEn,
      description: categoryData.description,
      displayOrder: categoryData.displayOrder,
      isActive: categoryData.isActive,
      trainingType: categoryData.trainingType
    })
  }, [open, categoryData])

  const handleBeforeUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return Upload.LIST_IGNORE
    if (file.size / 1024 / 1024 > 5) return Upload.LIST_IGNORE
    form.setFieldValue('image', file)
    return false
  }

  const handleSubmit = async () => {
    const values = await form.validateFields()
    onSubmit(values)
  }

  return (
    <Modal
      title='Chỉnh sửa danh mục huấn luyện'
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText='Cập nhật'
      cancelText='Hủy'
      centered
      width={600}
      confirmLoading={isPending}
      destroyOnClose
    >
      <Form form={form} layout='vertical' initialValues={{ isActive: true }}>
        <div className='flex justify-center mb-6'>
          <Form.Item name='image' className='!mb-0'>
            <Upload beforeUpload={handleBeforeUpload} showUploadList={false} accept='image/*'>
              <div className='cursor-pointer'>
                {imagePreview ? (
                  <div className='w-40 h-40 rounded-lg overflow-hidden border'>
                    <img src={imagePreview} className='w-full h-full object-cover' />
                  </div>
                ) : (
                  <div className='w-40 h-40 rounded-lg border-2 border-dashed flex items-center justify-center text-gray-400'>
                    Tải ảnh
                  </div>
                )}
              </div>
            </Upload>
          </Form.Item>
        </div>

        <Form.Item label='Tên danh mục (VI)' name='categoryName' rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label='Tên danh mục (EN)' name='categoryNameEn'>
          <Input />
        </Form.Item>

        <Form.Item label='Loại đào tạo' name='trainingType' rules={[{ required: true }]}>
          <Select
            options={[
              { label: 'Cơ bản', value: TrainingType.BASIC },
              { label: 'Chuyên sâu', value: TrainingType.SPECIAL }
            ]}
          />
        </Form.Item>

        <Form.Item label='Mô tả' name='description'>
          <Input.TextArea rows={3} />
        </Form.Item>

        <div className='grid grid-cols-2 gap-4'>
          <Form.Item label='Thứ tự hiển thị' name='displayOrder'>
            <InputNumber min={1} className='w-full' />
          </Form.Item>

          <Form.Item label='Kích hoạt' name='isActive' valuePropName='checked'>
            <Switch />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  )
}

export default EditDanhMucHuanLuyenView
