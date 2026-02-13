import type { CreateCenterRequest } from '@/domain/model/Center'
import { PlusOutlined } from '@ant-design/icons'
import { Button, Form, Input, Modal, Select } from 'antd'

interface Props {
  open: boolean
  isPending: boolean
  onOpenModal: () => void
  onCloseModal: () => void
  onSubmit: (values: CreateCenterRequest) => void
  provinces: any[]
  districts: any[]
  onProvinceChange: (code?: string) => void
}

const AddCenterView = ({
  open,
  isPending,
  onOpenModal,
  onCloseModal,
  onSubmit,
  provinces,
  districts,
  onProvinceChange
}: Props) => {
  const [form] = Form.useForm()

  const handleClose = () => {
    form.resetFields()
    onProvinceChange(undefined)
    onCloseModal()
  }

  const handleFinish = (values: CreateCenterRequest) => {
    const province = provinces.find((p) => p.Survey_ID === values.provinceID)
    const district = districts.find((d) => d.Survey_ID === values.districtID)

    const fullAddress = [values.address, district?.Survey_Name, province?.Survey_Name].filter(Boolean).join(', ')

    onSubmit({
      ...values,
      address: fullAddress
    })
  }

  return (
    <>
      <Button type='primary' icon={<PlusOutlined />} onClick={onOpenModal} className='bg-[#2A3A5E] hover:!bg-[#2A3A5E]'>
        Thêm trung tâm
      </Button>

      <Modal
        title='Thêm trung tâm'
        open={open}
        onCancel={handleClose}
        onOk={() => form.submit()}
        confirmLoading={isPending}
      >
        <Form form={form} layout='vertical' onFinish={handleFinish}>
          <Form.Item label='Tỉnh / Thành' name='provinceID' rules={[{ required: true }]}>
            <Select
              placeholder='Chọn tỉnh/thành'
              showSearch
              allowClear
              options={provinces.map((p) => ({
                label: p.Survey_Name,
                value: p.Survey_ID,
                code: p.Survey_Code
              }))}
              onChange={(_, option: any) => {
                onProvinceChange(option?.code)
                form.setFieldsValue({ districtID: undefined })
              }}
            />
          </Form.Item>

          <Form.Item label='Quận / Huyện' name='districtID' rules={[{ required: true }]}>
            <Select
              placeholder='Chọn quận/huyện'
              showSearch
              allowClear
              disabled={!districts.length}
              options={districts.map((d) => ({
                label: d.Survey_Name,
                value: d.Survey_ID
              }))}
            />
          </Form.Item>

          <Form.Item label='Tên trung tâm' name='centerName' rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label='Địa chỉ chi tiết' name='address' rules={[{ required: true }]}>
            <Input placeholder='56 ngõ 236 đường Khương Đình' />
          </Form.Item>

          <Form.Item label='Số điện thoại' name='phone'>
            <Input />
          </Form.Item>

          <Form.Item label='Email' name='email'>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddCenterView
