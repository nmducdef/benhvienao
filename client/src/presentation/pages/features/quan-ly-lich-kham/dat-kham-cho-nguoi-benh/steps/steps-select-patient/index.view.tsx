// StepSelectPatientView
import { useDatLichChoNguoiBenhContext } from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.context'
import { TeamOutlined, UserAddOutlined } from '@ant-design/icons'
import { Button, Col, DatePicker, Form, Input, Row, Select, Tabs } from 'antd'
import { useState } from 'react'

interface Props {
  centerOptions?: any[]
  patientOptions?: any[]
  onCenterChange: (centerId: number) => void
  onPatientChange: (patientId: number) => void
  onNextExisting?: () => void
  onNextNew?: () => void
  loadingCenters?: boolean
  loadingPatients?: boolean
  loadingPatientDetail?: boolean
  patientDetail?: any
}

const StepSelectPatientView = ({
  centerOptions,
  patientOptions,
  onCenterChange,
  onPatientChange,
  onNextExisting,
  onNextNew,
  loadingCenters,
  loadingPatients,
  loadingPatientDetail,
  patientDetail
}: Props) => {
  const [patientType, setPatientType] = useState('existing')
  const [form] = Form.useForm()
  const [newPatientForm] = Form.useForm()

  const { setContext } = useDatLichChoNguoiBenhContext()

  const handleCenterChange = (value: number) => {
    onCenterChange(value)
    form.setFieldValue('patient', undefined)
  }

  const handlePatientChange = (value: number) => {
    onPatientChange(value)
  }

  const handleExistingSubmit = () => {
    form.validateFields().then((values) => {
      setContext((prev) => ({
        ...prev,
        dataStepSelectPatient: {
          patientType: 'EXISTING',
          patientId: values.patient,
          centerId: values.center,
          reason: values.reason,
          symptoms: values.symptoms,
          notes: values.notes,
          patientDetail: patientDetail
        }
      }))
      onNextExisting?.()
    })
  }

  const handleNewSubmit = () => {
    newPatientForm.validateFields().then((values) => {
      setContext((prev) => ({
        ...prev,
        dataStepSelectPatient: {
          patientType: 'NEW',
          newPatientData: {
            fullName: values.fullName,
            phone: values.phone,
            email: values.email,
            dateOfBirth: values.dateOfBirth?.format('YYYY-MM-DD'),
            gender: values.gender,
            identityCard: values.identityCard,
            address: values.address
          },
          reason: values.reason,
          symptoms: values.symptoms,
          notes: values.notes
        }
      }))
      onNextNew?.()
    })
  }

  const tabItems = [
    {
      key: 'existing',
      label: (
        <span>
          <TeamOutlined />
          <span>Bệnh nhân cũ</span>
        </span>
      ),
      children: (
        <div className='p-4'>
          <h5 className='text-lg font-semibold mb-1'>Tìm kiếm bệnh nhân</h5>
          <p className='text-sm text-gray-500 mb-3'>Chọn trung tâm và bệnh nhân để tiếp tục</p>

          <Form form={form} layout='vertical'>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  label='Trung tâm'
                  name='center'
                  rules={[{ required: true, message: 'Vui lòng chọn trung tâm' }]}
                >
                  <Select
                    placeholder='Chọn trung tâm'
                    options={centerOptions}
                    onChange={handleCenterChange}
                    loading={loadingCenters}
                    showSearch
                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label='Bệnh nhân'
                  name='patient'
                  rules={[{ required: true, message: 'Vui lòng chọn bệnh nhân' }]}
                >
                  <Select
                    placeholder='Chọn bệnh nhân'
                    options={patientOptions}
                    onChange={handlePatientChange}
                    loading={loadingPatients}
                    disabled={!patientOptions || patientOptions.length === 0}
                    showSearch
                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                  />
                </Form.Item>
              </Col>
            </Row>

            {loadingPatientDetail && (
              <div className='bg-gray-50 border rounded p-3 text-center'>
                <span className='text-gray-600'>Đang tải thông tin...</span>
              </div>
            )}

            {patientDetail && !loadingPatientDetail && (
              <>
                <div className='bg-blue-50 border border-blue-200 rounded p-3 mb-3'>
                  <h6 className='font-semibold mb-2'>Thông tin bệnh nhân - Mã: {patientDetail.PID}</h6>
                  <Row gutter={[8, 8]}>
                    <Col span={6}>
                      <div className='text-xs text-gray-500'>Họ tên</div>
                      <div className='font-medium'>{patientDetail.Patient_Name}</div>
                    </Col>
                    <Col span={6}>
                      <div className='text-xs text-gray-500'>Giới tính</div>
                      <div className='font-medium'>{patientDetail.Sex ? 'Nam' : 'Nữ'}</div>
                    </Col>
                    <Col span={6}>
                      <div className='text-xs text-gray-500'>Năm sinh</div>
                      <div className='font-medium'>{patientDetail.YEAR_BIRTH || 'N/A'}</div>
                    </Col>
                    <Col span={6}>
                      <div className='text-xs text-gray-500'>SĐT</div>
                      <div className='font-medium'>{patientDetail.Telephone || 'N/A'}</div>
                    </Col>
                    <Col span={12}>
                      <div className='text-xs text-gray-500'>Địa chỉ</div>
                      <div className='font-medium'>{patientDetail.Address || 'N/A'}</div>
                    </Col>
                    {patientDetail.CenterName && (
                      <Col span={12}>
                        <div className='text-xs text-gray-500'>Trung tâm</div>
                        <div className='font-medium'>{patientDetail.CenterName}</div>
                      </Col>
                    )}
                  </Row>
                </div>

                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item label='Lý do khám' name='reason'>
                      <Input.TextArea placeholder='Nhập lý do khám' rows={2} />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label='Triệu chứng' name='symptoms'>
                      <Input.TextArea placeholder='Mô tả triệu chứng' rows={2} />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label='Ghi chú' name='notes'>
                      <Input.TextArea placeholder='Ghi chú thêm' rows={2} />
                    </Form.Item>
                  </Col>
                </Row>
              </>
            )}

            <div className='text-right mt-3'>
              <Button type='primary' onClick={handleExistingSubmit}>
                Tiếp tục
              </Button>
            </div>
          </Form>
        </div>
      )
    },
    {
      key: 'new',
      label: (
        <span>
          <UserAddOutlined />
          <span>Bệnh nhân mới</span>
        </span>
      ),
      children: (
        <div className='p-4'>
          <h5 className='text-lg font-semibold mb-1'>Đăng ký bệnh nhân mới</h5>
          <p className='text-sm text-gray-500 mb-3'>Nhập đầy đủ thông tin bệnh nhân</p>

          <Form form={newPatientForm} layout='vertical'>
            <div className='bg-blue-50 border-l-4 border-blue-500 p-2 mb-3 text-sm font-medium'>Thông tin bắt buộc</div>

            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  label={
                    <span>
                      Họ và tên <span className='text-red-500'>*</span>
                    </span>
                  }
                  name='fullName'
                  rules={[
                    { required: true, message: 'Vui lòng nhập họ tên' },
                    { max: 255, message: 'Tối đa 255 ký tự' }
                  ]}
                >
                  <Input placeholder='Nhập họ và tên' />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={
                    <span>
                      Số điện thoại <span className='text-red-500'>*</span>
                    </span>
                  }
                  name='phone'
                  rules={[
                    { required: true, message: 'Vui lòng nhập SĐT' },
                    { min: 10, message: 'Tối thiểu 10 số' },
                    { max: 20, message: 'Tối đa 20 số' },
                    { pattern: /^[0-9]+$/, message: 'Chỉ được nhập số' }
                  ]}
                >
                  <Input placeholder='Nhập số điện thoại' />
                </Form.Item>
              </Col>
            </Row>

            <div className='bg-gray-50 border-l-4 border-gray-400 p-2 mb-3 mt-2 text-sm font-medium'>
              Thông tin bổ sung
            </div>

            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  label='Email'
                  name='email'
                  rules={[
                    { type: 'email', message: 'Email không hợp lệ' },
                    { max: 100, message: 'Tối đa 100 ký tự' }
                  ]}
                >
                  <Input placeholder='example@gmail.com' />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label='Ngày sinh' name='dateOfBirth'>
                  <DatePicker placeholder='Chọn ngày sinh' format='YYYY-MM-DD' className='w-full' />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label='Giới tính' name='gender'>
                  <Select placeholder='Chọn giới tính'>
                    <Select.Option value={true}>Nam</Select.Option>
                    <Select.Option value={false}>Nữ</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label='CMND/CCCD' name='identityCard' rules={[{ max: 50, message: 'Tối đa 50 ký tự' }]}>
                  <Input placeholder='Nhập số CMND/CCCD' />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label='Địa chỉ' name='address' rules={[{ max: 255, message: 'Tối đa 255 ký tự' }]}>
                  <Input placeholder='Nhập địa chỉ' />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label='Lý do khám' name='reason'>
                  <Input.TextArea placeholder='Nhập lý do khám' rows={2} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label='Triệu chứng' name='symptoms'>
                  <Input.TextArea placeholder='Mô tả triệu chứng' rows={2} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label='Ghi chú' name='notes'>
                  <Input.TextArea placeholder='Ghi chú thêm' rows={2} />
                </Form.Item>
              </Col>
            </Row>

            <div className='text-right mt-3'>
              <Button type='primary' onClick={handleNewSubmit}>
                Tiếp tục
              </Button>
            </div>
          </Form>
        </div>
      )
    }
  ]

  return <Tabs activeKey={patientType} items={tabItems} onChange={setPatientType} type='card' size='small' />
}

export default StepSelectPatientView
