import { PlusOutlined } from '@ant-design/icons'
import { Button, Col, DatePicker, Form, Input, InputNumber, Modal, Row, Select } from 'antd'
import dayjs from 'dayjs'

interface Props {
  open: boolean
  isPending: boolean
  onOpenModal: () => void
  onCloseModal: () => void
  onSubmit: (values: any) => void
  provinceOptions?: any[]
  districtOptions?: any[]
  centerOptions?: any[]
  onProvinceChange: (provinceId: number) => void
}

const AddPatientView = ({
  open,
  isPending,
  onOpenModal,
  onCloseModal,
  onSubmit,
  provinceOptions,
  districtOptions,
  centerOptions,
  onProvinceChange
}: Props) => {
  const [form] = Form.useForm()

  const handleModalClose = () => {
    form.resetFields()
    onCloseModal()
  }

  const handleFormSubmit = (values: any) => {
    const submitData = {
      ...values,
      DOB: values.DOB ? dayjs(values.DOB).toISOString() : undefined
    }
    onSubmit(submitData)
    form.resetFields()
  }

  const handleValuesChange = (changedValues: any, allValues: any) => {
    if (changedValues.CanNang || changedValues.ChieuCao) {
      const { CanNang, ChieuCao } = allValues
      if (CanNang && ChieuCao) {
        const heightInMeters = ChieuCao / 100
        const bmi = (CanNang / (heightInMeters * heightInMeters)).toFixed(1)
        form.setFieldsValue({ BMI: parseFloat(bmi) })
      }
    }

    if (changedValues.ProvinceID) {
      form.setFieldsValue({ DistrictID: undefined })
      onProvinceChange(changedValues.ProvinceID)
    }
  }

  return (
    <div>
      <Button
        type='primary'
        size='middle'
        icon={<PlusOutlined />}
        onClick={onOpenModal}
        className='bg-[#2A3A5E] hover:!bg-[#2A3A5E] [&>span]:!p-0'
      >
        <span className='hidden sm:inline !p-0 !m-0'>Thêm bệnh nhân</span>
      </Button>

      <Modal
        title='Thêm bệnh nhân'
        open={open}
        onCancel={handleModalClose}
        onOk={() => form.submit()}
        okText='Lưu'
        cancelText='Hủy'
        confirmLoading={isPending}
        maskClosable={!isPending}
        closable={!isPending}
        width='90vw'
        style={{ maxWidth: 1400 }}
        centered
      >
        <Form
          form={form}
          layout='vertical'
          onFinish={handleFormSubmit}
          onValuesChange={handleValuesChange}
          disabled={isPending}
        >
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Tên bệnh nhân'
                name='Patient_Name'
                rules={[{ required: true, message: 'Vui lòng nhập tên bệnh nhân' }]}
                className='!mb-3'
              >
                <Input placeholder='Nguyễn Văn A' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Giới tính'
                name='Sex'
                rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
                className='!mb-3'
              >
                <Select placeholder='Chọn giới tính'>
                  <Select.Option value={true}>Nam</Select.Option>
                  <Select.Option value={false}>Nữ</Select.Option>
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Ngày sinh' name='DOB' className='!mb-3'>
                <DatePicker placeholder='Chọn ngày sinh' format='DD/MM/YYYY' className='w-full' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Năm sinh' name='YEAR_BIRTH' className='!mb-3'>
                <InputNumber placeholder='2015' className='w-full' min={1900} max={new Date().getFullYear()} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Số điện thoại'
                name='Telephone'
                rules={[{ pattern: /^[0-9]{10}$/, message: 'Số điện thoại phải có 10 chữ số' }]}
                className='!mb-3'
              >
                <Input placeholder='0987654321' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Email'
                name='Email'
                rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
                className='!mb-3'
              >
                <Input placeholder='parent@example.com' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Số CMND/CCCD' name='IdentifyNum' className='!mb-3'>
                <Input placeholder='001234567890' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Số hộ chiếu' name='PassportNo' className='!mb-3'>
                <Input placeholder='A12345678' />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Trung tâm'
                name='CenterID'
                rules={[{ required: true, message: 'Vui lòng chọn trung tâm' }]}
                className='!mb-3'
              >
                <Select
                  placeholder='Chọn trung tâm'
                  options={centerOptions}
                  showSearch
                  filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                  allowClear
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 8]}>
            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Tỉnh/Thành phố'
                name='ProvinceID'
                rules={[{ required: true, message: 'Vui lòng chọn tỉnh/thành phố' }]}
                className='!mb-3'
              >
                <Select
                  placeholder='Chọn tỉnh/thành phố'
                  options={provinceOptions}
                  showSearch={{
                    filterOption: (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                  }}
                  allowClear
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label='Quận/Huyện'
                name='DistrictID'
                rules={[{ required: true, message: 'Vui lòng chọn quận/huyện' }]}
                className='!mb-3'
              >
                <Select
                  placeholder='Chọn quận/huyện'
                  options={districtOptions}
                  showSearch={{
                    filterOption: (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                  }}
                  disabled={!form.getFieldValue('ProvinceID')}
                  allowClear
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Địa chỉ làm việc' name='DiaChiLamViec' className='!mb-3'>
                <Input placeholder='456 Phố Huế, Hai Bà Trưng, Hà Nội' />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item label='Địa chỉ chi tiết' name='Address' className='!mb-3'>
                <Input placeholder='123 Đường Láng, Đống Đa, Hà Nội' />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 8]}>
            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Cân nặng (kg)' name='CanNang' className='!mb-3'>
                <InputNumber placeholder='25.5' className='w-full' min={0} step={0.1} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='Chiều cao (cm)' name='ChieuCao' className='!mb-3'>
                <InputNumber placeholder='120.5' className='w-full' min={0} step={0.1} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item label='BMI' name='BMI' className='!mb-3'>
                <InputNumber placeholder='17.5' className='w-full' min={0} step={0.1} disabled />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label='Chẩn đoán' name='Diagnostic' className='!mb-3'>
                <Input.TextArea placeholder='Rối loạn phổ tự kỷ mức độ nhẹ' rows={2} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label='Chẩn đoán bổ sung' name='Diagnostic_Addition' className='!mb-3'>
                <Input.TextArea placeholder='Cần can thiệp sớm, trị liệu ngôn ngữ' rows={2} />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item label='Ghi chú' name='Comment' className='!mb-3'>
                <Input.TextArea placeholder='Trẻ có khả năng giao tiếp cơ bản...' rows={2} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  )
}

export default AddPatientView
