// StepConfirmView - Xóa logic build data, chỉ giữ UI
import { useDatLichChoNguoiBenhContext } from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.context'
import { Card, Row, Col, Descriptions, Tag, Button, Divider } from 'antd'
import { UserOutlined, CalendarOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'

interface Props {
  onBack?: () => void
  onConfirm?: () => void
}

const StepConfirmView = ({ onBack, onConfirm }: Props) => {
  const { dataStepAppointmentSlot, dataStepSelectPatient } = useDatLichChoNguoiBenhContext()

  const isNewPatient = dataStepSelectPatient?.patientType === 'NEW'

  return (
    <div className='p-4'>
      <Card className='mb-4'>
        <div className='text-center mb-4'>
          <CheckCircleOutlined className='text-5xl text-blue-500 mb-2' />
          <h2 className='text-xl font-bold'>Xác nhận thông tin đặt lịch khám</h2>
          <p className='text-gray-500'>Vui lòng kiểm tra kỹ thông tin trước khi xác nhận</p>
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={12}>
          <Card
            title={
              <span>
                <UserOutlined className='mr-2' />
                Thông tin bệnh nhân
              </span>
            }
            bordered={false}
          >
            {isNewPatient ? (
              <>
                <Tag color='green' className='mb-3'>
                  Bệnh nhân mới
                </Tag>
                <Descriptions column={1} size='small'>
                  <Descriptions.Item label='Họ và tên'>
                    {dataStepSelectPatient?.newPatientData?.fullName}
                  </Descriptions.Item>
                  <Descriptions.Item label='Số điện thoại'>
                    {dataStepSelectPatient?.newPatientData?.phone}
                  </Descriptions.Item>
                  <Descriptions.Item label='Email'>
                    {dataStepSelectPatient?.newPatientData?.email || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Ngày sinh'>
                    {dataStepSelectPatient?.newPatientData?.dateOfBirth
                      ? dayjs(dataStepSelectPatient?.newPatientData?.dateOfBirth).format('DD/MM/YYYY')
                      : 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Giới tính'>
                    {dataStepSelectPatient?.newPatientData?.gender !== undefined
                      ? dataStepSelectPatient?.newPatientData?.gender
                        ? 'Nam'
                        : 'Nữ'
                      : 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='CMND/CCCD'>
                    {dataStepSelectPatient?.newPatientData?.identityCard || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Địa chỉ'>
                    {dataStepSelectPatient?.newPatientData?.address || 'N/A'}
                  </Descriptions.Item>
                </Descriptions>
              </>
            ) : (
              <>
                <Tag color='blue' className='mb-3'>
                  Bệnh nhân cũ
                </Tag>
                <Descriptions column={1} size='small'>
                  <Descriptions.Item label='Mã bệnh nhân'>
                    {dataStepSelectPatient?.patientDetail?.PID}
                  </Descriptions.Item>
                  <Descriptions.Item label='Họ và tên'>
                    {dataStepSelectPatient?.patientDetail?.Patient_Name}
                  </Descriptions.Item>
                  <Descriptions.Item label='Giới tính'>
                    {dataStepSelectPatient?.patientDetail?.Sex ? 'Nam' : 'Nữ'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Năm sinh'>
                    {dataStepSelectPatient?.patientDetail?.YEAR_BIRTH || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Số điện thoại'>
                    {dataStepSelectPatient?.patientDetail?.Telephone || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Địa chỉ'>
                    {dataStepSelectPatient?.patientDetail?.Address || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label='Trung tâm'>
                    {dataStepSelectPatient?.patientDetail?.CenterName || 'N/A'}
                  </Descriptions.Item>
                </Descriptions>
              </>
            )}

            {(dataStepSelectPatient?.reason || dataStepSelectPatient?.symptoms || dataStepSelectPatient?.notes) && (
              <>
                <Divider />
                <Descriptions column={1} size='small'>
                  {dataStepSelectPatient?.reason && (
                    <Descriptions.Item label='Lý do khám'>{dataStepSelectPatient?.reason}</Descriptions.Item>
                  )}
                  {dataStepSelectPatient?.symptoms && (
                    <Descriptions.Item label='Triệu chứng'>{dataStepSelectPatient?.symptoms}</Descriptions.Item>
                  )}
                  {dataStepSelectPatient?.notes && (
                    <Descriptions.Item label='Ghi chú'>{dataStepSelectPatient?.notes}</Descriptions.Item>
                  )}
                </Descriptions>
              </>
            )}
          </Card>
        </Col>

        <Col span={12}>
          <Card
            title={
              <span>
                <CalendarOutlined className='mr-2' />
                Thông tin lịch khám
              </span>
            }
            bordered={false}
          >
            <Descriptions column={1} size='small'>
              <Descriptions.Item label='Bác sĩ'>
                <div className='font-semibold'>{dataStepAppointmentSlot?.doctorInfo?.fullName}</div>
                <div className='text-xs text-gray-500'>{dataStepAppointmentSlot?.doctorInfo?.doctorCode}</div>
              </Descriptions.Item>
              <Descriptions.Item label='Trung tâm'>
                {dataStepAppointmentSlot?.doctorInfo?.centerName || 'N/A'}
              </Descriptions.Item>
              <Descriptions.Item label='Ngày khám'>
                <Tag color='blue' icon={<CalendarOutlined />}>
                  {dayjs(dataStepAppointmentSlot?.workDate).format('DD/MM/YYYY')}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label='Giờ khám'>
                <Tag color='green' icon={<ClockCircleOutlined />}>
                  {dataStepAppointmentSlot?.slotInfo?.startTime?.substring(0, 5)} -{' '}
                  {dataStepAppointmentSlot?.slotInfo?.endTime?.substring(0, 5)}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            <div className='bg-blue-50 border border-blue-200 rounded p-3 mt-4'>
              <div className='text-sm font-semibold mb-2'>Lưu ý:</div>
              <ul className='text-sm text-gray-600 space-y-1 pl-4'>
                <li>Vui lòng đến trước giờ hẹn 15 phút</li>
                <li>Mang theo CMND/CCCD và các giấy tờ liên quan</li>
                <li>Liên hệ trung tâm nếu cần thay đổi lịch khám</li>
              </ul>
            </div>
          </Card>
        </Col>
      </Row>

      <div className='mt-4 flex justify-end gap-2'>
        <Button size='large' onClick={onBack}>
          Quay lại
        </Button>
        <Button type='primary' size='large' icon={<CheckCircleOutlined />} onClick={onConfirm}>
          Xác nhận đặt lịch
        </Button>
      </div>
    </div>
  )
}

export default StepConfirmView
