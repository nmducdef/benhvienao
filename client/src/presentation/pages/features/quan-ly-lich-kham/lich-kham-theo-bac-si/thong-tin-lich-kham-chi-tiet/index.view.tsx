import {
  AlertOutlined,
  CalendarOutlined,
  FileTextOutlined,
  HomeOutlined,
  IdcardOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined
} from '@ant-design/icons'
import { Avatar, Divider, Drawer, Tag } from 'antd'
import dayjs from 'dayjs'

interface Props {
  open: boolean
  onClose: () => void
  dataDetailSlot?: any
  loading?: boolean
}

const ThongTinLichSuKhamChiTietView = ({ open, onClose, dataDetailSlot, loading }: Props) => {
  const slot = dataDetailSlot?.slot
  const appointment = dataDetailSlot?.appointment

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { color: string; text: string }> = {
      PENDING: { color: 'orange', text: 'Chờ xác nhận' },
      CONFIRMED: { color: 'blue', text: 'Đã xác nhận' },
      COMPLETED: { color: 'green', text: 'Hoàn thành' },
      CANCELLED: { color: 'red', text: 'Đã hủy' }
    }
    return configs[status] || { color: 'default', text: status }
  }

  const statusConfig = appointment ? getStatusConfig(appointment.status) : null

  return (
    <Drawer
      placement='right'
      onClose={onClose}
      open={open}
      width={500}
      mask={false}
      zIndex={1001}
      title='Thông tin lịch khám'
      className='drawer-chi-tiet'
      rootClassName='drawer-chi-tiet'
      loading={loading}
    >
      {dataDetailSlot && (
        <div className='space-y-4'>
          <div className='bg-blue-50 p-4 rounded-lg'>
            <h3 className='font-semibold text-base mb-3 flex items-center gap-2'>
              <CalendarOutlined className='text-blue-600' />
              Thông tin ca khám
            </h3>
            <div className='space-y-2 text-sm'>
              <div className='flex items-center justify-between'>
                <span className='text-gray-600'>Ngày khám:</span>
                <span className='font-medium'>{dayjs(slot?.workDate).format('DD/MM/YYYY')}</span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-gray-600'>Thời gian:</span>
                <span className='font-medium'>
                  {dayjs(slot?.startTime, 'HH:mm:ss').format('HH:mm')} -{' '}
                  {dayjs(slot?.endTime, 'HH:mm:ss').format('HH:mm')}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-gray-600'>Trạng thái:</span>
                <Tag color={slot?.status === 'BOOKED' ? 'red' : 'green'}>
                  {slot?.status === 'BOOKED' ? 'Đã đặt' : 'Còn trống'}
                </Tag>
              </div>
            </div>
          </div>

          {appointment && (
            <>
              <Divider className='my-3'>Thông tin bệnh nhân</Divider>

              <div className='bg-gray-50 p-4 rounded-lg'>
                <div className='flex items-center gap-3 mb-4'>
                  <Avatar size={48} icon={<UserOutlined />} className='bg-blue-500' />
                  <div>
                    <h4 className='font-semibold text-base'>{appointment.fullName}</h4>
                    <div className='flex items-center gap-3 text-xs text-gray-500'>
                      <span>{appointment.gender ? 'Nam' : 'Nữ'}</span>
                      <span>•</span>
                      <span>{dayjs().diff(dayjs(appointment.dateOfBirth), 'year')} tuổi</span>
                      <span>•</span>
                      <Tag color={statusConfig?.color}>{statusConfig?.text}</Tag>
                    </div>
                  </div>
                </div>

                <div className='space-y-3 text-sm'>
                  <div className='flex items-start gap-2'>
                    <PhoneOutlined className='text-gray-400 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-gray-600 text-xs'>Số điện thoại</div>
                      <div className='font-medium'>{appointment.phone}</div>
                    </div>
                  </div>

                  <div className='flex items-start gap-2'>
                    <MailOutlined className='text-gray-400 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-gray-600 text-xs'>Email</div>
                      <div className='font-medium break-all'>{appointment.email}</div>
                    </div>
                  </div>

                  <div className='flex items-start gap-2'>
                    <IdcardOutlined className='text-gray-400 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-gray-600 text-xs'>CMND/CCCD</div>
                      <div className='font-medium'>{appointment.identityCard}</div>
                    </div>
                  </div>

                  <div className='flex items-start gap-2'>
                    <CalendarOutlined className='text-gray-400 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-gray-600 text-xs'>Ngày sinh</div>
                      <div className='font-medium'>{dayjs(appointment.dateOfBirth).format('DD/MM/YYYY')}</div>
                    </div>
                  </div>

                  <div className='flex items-start gap-2'>
                    <HomeOutlined className='text-gray-400 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-gray-600 text-xs'>Địa chỉ</div>
                      <div className='font-medium'>{appointment.address}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thông tin khám bệnh */}
              <Divider className='my-3'>Thông tin khám</Divider>

              <div className='space-y-3'>
                <div className='bg-orange-50 p-3 rounded-lg'>
                  <div className='flex items-start gap-2'>
                    <FileTextOutlined className='text-orange-600 mt-0.5' />
                    <div className='flex-1'>
                      <div className='text-xs text-gray-600 mb-1'>Lý do khám</div>
                      <div className='font-medium text-sm'>{appointment.reason}</div>
                    </div>
                  </div>
                </div>

                {appointment.symptoms && (
                  <div className='bg-red-50 p-3 rounded-lg'>
                    <div className='flex items-start gap-2'>
                      <AlertOutlined className='text-red-600 mt-0.5' />
                      <div className='flex-1'>
                        <div className='text-xs text-gray-600 mb-1'>Triệu chứng</div>
                        <div className='font-medium text-sm'>{appointment.symptoms}</div>
                      </div>
                    </div>
                  </div>
                )}

                {appointment.notes && (
                  <div className='bg-yellow-50 p-3 rounded-lg'>
                    <div className='flex items-start gap-2'>
                      <FileTextOutlined className='text-yellow-600 mt-0.5' />
                      <div className='flex-1'>
                        <div className='text-xs text-gray-600 mb-1'>Ghi chú</div>
                        <div className='font-medium text-sm'>{appointment.notes}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className='bg-gray-50 p-3 rounded-lg mt-4'>
                <div className='text-xs text-gray-500 space-y-1'>
                  <div className='flex items-center justify-between'>
                    <span>Loại bệnh nhân:</span>
                    <Tag>{appointment.patientType === 'EXISTING' ? 'Tái khám' : 'Mới'}</Tag>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span>Thời gian đặt:</span>
                    <span className='font-medium'>{dayjs(appointment.bookedAt).format('DD/MM/YYYY HH:mm')}</span>
                  </div>
                  {appointment.confirmedAt && (
                    <div className='flex items-center justify-between'>
                      <span>Thời gian xác nhận:</span>
                      <span className='font-medium'>{dayjs(appointment.confirmedAt).format('DD/MM/YYYY HH:mm')}</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </Drawer>
  )
}

export default ThongTinLichSuKhamChiTietView
