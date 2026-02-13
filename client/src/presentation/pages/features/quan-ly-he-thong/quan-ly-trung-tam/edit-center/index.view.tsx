import { Modal, Form, Input, Select } from 'antd'
import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  detailCenterData?: any
  provinces: any[]
  districts: any[]
  onProvinceChange: (provinceCode?: string) => void
  onSubmit: (values: any) => void
  confirmLoading?: boolean
}

const EditCenterView = ({
  open,
  onClose,
  detailCenterData,
  provinces,
  districts,
  onProvinceChange,
  onSubmit,
  confirmLoading
}: Props) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (detailCenterData) {
      form.setFieldsValue(detailCenterData)
    }
  }, [detailCenterData, form])

  return (
    <Modal
      title='Cập nhật trung tâm'
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
      destroyOnClose
    >
      <Form form={form} layout='vertical' onFinish={onSubmit}>
        <Form.Item label='Tên trung tâm' name='CenterName' rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label='Tỉnh / Thành' name='ProvinceID' rules={[{ required: true }]}>
          <Select
            showSearch
            allowClear
            options={provinces.map((p) => ({
              label: p.Survey_Name,
              value: p.Survey_ID,
              code: p.Survey_Code
            }))}
            onChange={(_, option: any) => {
              onProvinceChange(option?.code)
              form.setFieldsValue({ DistrictID: undefined })
            }}
          />
        </Form.Item>

        <Form.Item label='Quận / Huyện' name='DistrictID' rules={[{ required: true }]}>
          <Select
            showSearch
            allowClear
            disabled={!districts.length}
            options={districts.map((d) => ({
              label: d.Survey_Name,
              value: d.Survey_ID
            }))}
          />
        </Form.Item>

        <Form.Item label='Địa chỉ chi tiết' name='Address' rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label='Số điện thoại' name='Phone'>
          <Input />
        </Form.Item>

        <Form.Item label='Email' name='Email'>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default EditCenterView
