import type { Center } from '@/domain/model/Center'
import { PlusOutlined } from '@ant-design/icons'
import { Button, Col, Form, Input, Modal, Row, Select } from 'antd'
import { useEffect } from 'react'

interface Props {
  open: boolean
  isPending: boolean
  centers?: Array<{ CenterID: number; CenterName: string }>
  centerDetail?: Center
  onOpenModal: () => void
  onCloseModal: () => void
  onSubmit: (values: any) => void
  provinces: any[]
  districts: any[]
  onProvinceChange: (code?: string) => void
  onCenterChange: (centerId?: number) => void
}

const AddUserView = ({
  open,
  isPending,
  centers,
  onOpenModal,
  onCloseModal,
  onSubmit,
  provinces,
  districts,
  onProvinceChange,
  onCenterChange,
  centerDetail
}: Props) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (centerDetail && provinces.length > 0) {
      const province = provinces.find((p) => p.Survey_ID === centerDetail.ProvinceID)

      form.setFieldsValue({
        workProvinceId: centerDetail.ProvinceID,
        workDistrictId: centerDetail.DistrictID,
        workAddress: centerDetail.Address || ''
      })

      if (province?.Survey_Code) {
        onProvinceChange(province.Survey_Code)
      }
    }
  }, [centerDetail, provinces, form, onProvinceChange])

  const handleModalClose = () => {
    form.resetFields()
    onProvinceChange(undefined)
    onCenterChange(undefined)
    onCloseModal()
  }

  const handleFormSubmit = (values: any) => {
    const province = provinces.find((p) => p.Survey_ID === values.workProvinceId)
    const district = districts.find((d) => d.Survey_ID === values.workDistrictId)

    const fullAddress = [values.workAddress, district?.Survey_Name, province?.Survey_Name].filter(Boolean).join(', ')

    onSubmit({
      ...values,
      workAddress: fullAddress || values.workAddress
    })

    form.resetFields()
    onProvinceChange(undefined)
    onCenterChange(undefined)
  }

  const handleCenterSelectChange = (centerId: number | undefined) => {
    if (!centerId) {
      form.setFieldsValue({
        workProvinceId: undefined,
        workDistrictId: undefined,
        workAddress: ''
      })
      onProvinceChange(undefined)
    }

    onCenterChange(centerId)
  }

  const isCenterSelected = !!centerDetail

  return (
    <div>
      <Button
        type='primary'
        size='middle'
        icon={<PlusOutlined />}
        onClick={onOpenModal}
        className='bg-[#2A3A5E] hover:!bg-[#2A3A5E]'
      >
        <span className='hidden sm:inline'>Thêm người dùng</span>
      </Button>

      <Modal
        title='Thêm người dùng'
        open={open}
        onCancel={handleModalClose}
        onOk={() => form.submit()}
        okText='Lưu'
        cancelText='Hủy'
        confirmLoading={isPending}
        maskClosable={!isPending}
        closable={!isPending}
        width={800}
      >
        <Form
          form={form}
          layout='vertical'
          onFinish={handleFormSubmit}
          disabled={isPending}
          initialValues={{
            username: '',
            password: '',
            fullName: '',
            phone: '',
            email: '',
            centerId: undefined,
            workProvinceId: undefined,
            workDistrictId: undefined,
            workAddress: ''
          }}
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label='Tên đăng nhập'
                name='username'
                rules={[
                  { required: true, message: 'Vui lòng nhập tên đăng nhập' },
                  { max: 50, message: 'Tên đăng nhập không được vượt quá 50 ký tự' }
                ]}
              >
                <Input placeholder='admin_center_1' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item
                label='Mật khẩu'
                name='password'
                rules={[
                  { required: true, message: 'Vui lòng nhập mật khẩu' },
                  { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự' },
                  { max: 100, message: 'Mật khẩu không được vượt quá 100 ký tự' }
                ]}
              >
                <Input.Password placeholder='******' />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label='Họ và tên'
                name='fullName'
                rules={[{ max: 150, message: 'Họ và tên không được vượt quá 150 ký tự' }]}
              >
                <Input placeholder='Nguyễn Văn A' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item
                label='Số điện thoại'
                name='phone'
                rules={[
                  { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại phải có 10-11 chữ số' },
                  { max: 20, message: 'Số điện thoại không được vượt quá 20 ký tự' }
                ]}
              >
                <Input placeholder='0901234567' />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label='Email'
                name='email'
                rules={[
                  { type: 'email', message: 'Email không hợp lệ' },
                  { max: 100, message: 'Email không được vượt quá 100 ký tự' }
                ]}
              >
                <Input placeholder='user@example.com' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label='Trung tâm' name='centerId'>
                <Select
                  placeholder='Chọn trung tâm'
                  allowClear
                  showSearch={{
                    filterOption: (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                  }}
                  loading={!centers}
                  options={centers?.map((center) => ({
                    label: center.CenterName,
                    value: center.CenterID
                  }))}
                  onChange={handleCenterSelectChange}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label='Tỉnh / Thành làm việc' name='workProvinceId'>
                <Select
                  placeholder='Chọn tỉnh/thành'
                  showSearch={{
                    filterOption: (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                  }}
                  allowClear
                  disabled={isCenterSelected}
                  options={provinces.map((p) => ({
                    label: p.Survey_Name,
                    value: p.Survey_ID,
                    code: p.Survey_Code
                  }))}
                  onChange={(_, option: any) => {
                    onProvinceChange(option?.code)
                    form.setFieldsValue({ workDistrictId: undefined })
                  }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label='Quận / Huyện làm việc' name='workDistrictId'>
                <Select
                  placeholder='Chọn quận/huyện'
                  showSearch={{
                    filterOption: (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                  }}
                  allowClear
                  disabled={isCenterSelected || !districts.length}
                  options={districts.map((d) => ({
                    label: d.Survey_Name,
                    value: d.Survey_ID
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                label='Địa chỉ làm việc chi tiết'
                name='workAddress'
                rules={[{ max: 255, message: 'Địa chỉ không được vượt quá 255 ký tự' }]}
              >
                <Input placeholder='Số 10, Đường Láng Hạ' disabled={isCenterSelected} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  )
}

export default AddUserView
