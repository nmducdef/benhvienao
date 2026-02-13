import { Modal, Form, Input, Select, DatePicker, InputNumber, Row, Col, Button } from 'antd'
import dayjs from 'dayjs'
import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  detailPatientData?: any
  detailPatientLoading?: boolean
  centerOptions?: any[]
  provinceOptions?: any[]
  districtOptions?: any[]
  onProvinceChange?: (provinceId: number) => void
  onSubmit?: (values: any) => void
  isPendingUpdate?: boolean
}

const DetailNguoiBenhView = (props: Props) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (props.detailPatientData) {
      form.setFieldsValue({
        ...props.detailPatientData,
        DOB: props.detailPatientData.DOB ? dayjs(props.detailPatientData.DOB) : null
      })
    }
  }, [props.detailPatientData, form])

  const handleValuesChange = (_: any, allValues: any) => {
    if (allValues.CanNang && allValues.ChieuCao) {
      const h = allValues.ChieuCao / 100
      form.setFieldsValue({
        BMI: Number((allValues.CanNang / (h * h)).toFixed(1))
      })
    }
  }

  const handleSubmit = (values: any) => {
    const submitData = {
      ...values,
      DOB: values.DOB ? dayjs(values.DOB).toISOString() : null
    }
    props.onSubmit?.(submitData)
  }

  return (
    <Modal
      title='Chi tiết người bệnh'
      open={props.open}
      onCancel={props.onClose}
      width='90vw'
      style={{ maxWidth: 1400 }}
      centered
      footer={[
        <Button key='cancel' onClick={props.onClose}>
          Đóng
        </Button>,
        <Button key='save' type='primary' onClick={() => form.submit()}>
          Lưu thay đổi
        </Button>
      ]}
    >
      <Form
        form={form}
        layout='vertical'
        onValuesChange={handleValuesChange}
        onFinish={handleSubmit}
        disabled={props.detailPatientLoading || props.isPendingUpdate}
      >
        <Row gutter={[16, 8]}>
          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Tên bệnh nhân' name='Patient_Name' className='!mb-3'>
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Giới tính' name='Sex' className='!mb-3'>
              <Select
                options={[
                  { value: true, label: 'Nam' },
                  { value: false, label: 'Nữ' }
                ]}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Ngày sinh' name='DOB' className='!mb-3'>
              <DatePicker format='DD/MM/YYYY' className='w-full' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Năm sinh' name='YEAR_BIRTH' className='!mb-3'>
              <InputNumber className='w-full' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Số điện thoại' name='Telephone' className='!mb-3'>
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Email' name='Email' className='!mb-3'>
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Số CMND/CCCD' name='IdentifyNum' className='!mb-3'>
              <Input placeholder='001234567890' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Số hộ chiếu' name='PassportNo' className='!mb-3'>
              <Input placeholder='Nhập số hộ chiếu' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Trung tâm' name='CenterID' className='!mb-3'>
              <Select options={props.centerOptions} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 8]}>
          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Tỉnh/Thành phố' name='ProvinceID' className='!mb-3'>
              <Select
                options={props.provinceOptions}
                onChange={(provinceId) => {
                  form.setFieldsValue({ DistrictID: undefined })
                  props.onProvinceChange?.(provinceId)
                }}
                showSearch
                filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Quận/Huyện' name='DistrictID' className='!mb-3'>
              <Select
                options={props.districtOptions}
                showSearch
                filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Địa chỉ làm việc' name='DiaChiLamViec' className='!mb-3'>
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item label='Địa chỉ chi tiết' name='Address' className='!mb-3'>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 8]}>
          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Cân nặng (kg)' name='CanNang' className='!mb-3'>
              <InputNumber className='w-full' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='Chiều cao (cm)' name='ChieuCao' className='!mb-3'>
              <InputNumber className='w-full' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Form.Item label='BMI' name='BMI' className='!mb-3'>
              <InputNumber className='w-full' />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item label='Chẩn đoán' name='Diagnostic' className='!mb-3'>
              <Input.TextArea rows={2} />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item label='Chẩn đoán bổ sung' name='Diagnostic_Addition' className='!mb-3'>
              <Input.TextArea rows={2} />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item label='Ghi chú' name='Comment' className='!mb-3'>
              <Input.TextArea rows={2} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}

export default DetailNguoiBenhView
