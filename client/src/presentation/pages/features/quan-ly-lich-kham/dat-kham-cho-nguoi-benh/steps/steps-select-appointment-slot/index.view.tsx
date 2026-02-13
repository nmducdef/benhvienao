import { Row, Col, Form, Select, Input, Card, Avatar, Empty, Spin, Button, Tag } from 'antd'
import { UserOutlined, LeftOutlined, RightOutlined, ClockCircleOutlined, ArrowRightOutlined } from '@ant-design/icons'
import React from 'react'
import dayjs from 'dayjs'
import 'dayjs/locale/vi'

dayjs.locale('vi')

interface Props {
  centerOptions?: any[]
  doctors?: any[]
  appointmentSlots?: any[]
  selectedDoctorId?: number
  selectedWorkDate?: string
  selectedSlotId?: number
  onFilterChange?: (values: { centerId?: number | undefined; keyword?: string }) => void
  onDoctorSelect?: (doctorId: number) => void
  onDateSelect?: (date: string) => void
  onSlotSelect?: (slotId: number) => void
  onNext?: () => void
  isLoadingDoctors?: boolean
  isLoadingSlots?: boolean
}

const StepSelectAppointmentSlotView = (props: Props) => {
  const [form] = Form.useForm()
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleCenterChange = (value: number | undefined) => {
    props.onFilterChange?.({ centerId: value })
  }

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.onFilterChange?.({ keyword: e.target.value })
  }

  const handleDoctorCardClick = (doctorId: number) => {
    props.onDoctorSelect?.(doctorId)
  }

  const handleDateClick = (date: string) => {
    props.onDateSelect?.(date)
  }

  const handleSlotClick = (slot: any) => {
    if (slot.status === 'AVAILABLE') {
      props.onSlotSelect?.(slot.slotId)
    }
  }

  const generateNext30Days = () => {
    const days = []
    for (let i = 0; i < 30; i++) {
      const date = dayjs().add(i, 'day')
      days.push({
        date: date.format('YYYY-MM-DD'),
        dayOfWeek: date.format('ddd'),
        dayOfMonth: date.format('DD'),
        month: date.format('MM'),
        fullDate: date
      })
    }
    return days
  }

  const days = generateNext30Days()

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const formatTime = (time: string) => {
    return time.substring(0, 5)
  }

  const getSlotClassName = (slot: any) => {
    const isBooked = slot.status === 'BOOKED'
    const isSelected = props.selectedSlotId === slot.slotId

    let className = 'transition-shadow '

    if (isBooked) {
      className += 'opacity-50 cursor-not-allowed bg-gray-100'
    } else {
      className += 'cursor-pointer hover:shadow-md '
      if (isSelected) {
        className += 'border-blue-500 border-2 bg-blue-50'
      }
    }

    return className
  }

  const getStatusTag = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return <Tag color='green'>Có sẵn</Tag>
      case 'BOOKED':
        return <Tag color='red'>Đã đặt</Tag>
      case 'CANCELLED':
        return <Tag color='orange'>Đã hủy</Tag>
      default:
        return null
    }
  }

  const isNextButtonDisabled = !props.selectedDoctorId || !props.selectedSlotId

  return (
    <div className='p-4' style={{ height: 'calc(100vh - 140px)', overflow: 'hidden' }}>
      <Row gutter={16} style={{ height: '100%' }}>
        {/* Left Column - Filters and Doctors */}
        <Col span={7} style={{ height: '100%' }}>
          <Card
            className='h-full'
            bodyStyle={{
              padding: '16px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            <div className='mb-3'>
              <Form layout='vertical' size='small' form={form}>
                <Form.Item label='Chọn trung tâm' name='centerId' className='mb-2'>
                  <Select
                    placeholder='Chọn trung tâm'
                    options={props.centerOptions}
                    onChange={handleCenterChange}
                    allowClear
                  />
                </Form.Item>

                <Form.Item label='Từ khóa' name='keyword' className='mb-0'>
                  <Input placeholder='Nhập keyword' onChange={handleKeywordChange} allowClear />
                </Form.Item>
              </Form>
            </div>

            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <h4 className='text-sm font-semibold mb-2'>Danh sách bác sĩ</h4>

              <div style={{ flex: 1, overflowY: 'auto' }}>
                {props.isLoadingDoctors ? (
                  <div className='flex justify-center items-center h-32'>
                    <Spin />
                  </div>
                ) : !props.doctors || props.doctors.length === 0 ? (
                  <Empty description='Không có bác sĩ nào' image={Empty.PRESENTED_IMAGE_SIMPLE} />
                ) : (
                  <div className='space-y-2'>
                    {props.doctors.map((doctor) => (
                      <Card
                        key={doctor.doctorId}
                        className={`cursor-pointer hover:shadow-md transition-shadow ${
                          props.selectedDoctorId === doctor.doctorId ? 'border-blue-500 border-2' : ''
                        }`}
                        onClick={() => handleDoctorCardClick(doctor.doctorId)}
                        size='small'
                        bodyStyle={{ padding: '10px' }}
                      >
                        <div className='flex items-center gap-2'>
                          <Avatar size={40} icon={<UserOutlined />} className='bg-blue-500 flex-shrink-0' />
                          <div className='flex-1 min-w-0'>
                            <div className='font-semibold text-sm truncate'>{doctor.fullName}</div>
                            <div className='text-xs text-gray-500'>{doctor.doctorCode}</div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>
        </Col>

        <Col span={17} style={{ height: '100%' }}>
          <Card
            className='h-full'
            bodyStyle={{
              padding: '16px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {!props.selectedDoctorId ? (
              <Empty description='Vui lòng chọn bác sĩ' className='mt-20' />
            ) : (
              <>
                <div className='mb-4'>
                  <h3 className='text-base font-semibold mb-3'>Chọn ngày khám</h3>
                  <div className='flex items-center gap-2'>
                    <Button icon={<LeftOutlined />} size='small' onClick={() => scroll('left')} />
                    <div
                      ref={scrollRef}
                      className='flex-1 overflow-x-auto flex gap-2'
                      style={{ scrollbarWidth: 'thin', scrollBehavior: 'smooth' }}
                    >
                      {days.map((day) => (
                        <Card
                          key={day.date}
                          className={`cursor-pointer hover:shadow-md transition-shadow flex-shrink-0 ${
                            props.selectedWorkDate === day.date ? 'border-blue-500 border-2' : ''
                          }`}
                          onClick={() => handleDateClick(day.date)}
                          size='small'
                          bodyStyle={{ padding: '10px', textAlign: 'center', width: '70px' }}
                        >
                          <div className='text-xs text-gray-500'>{day.dayOfWeek}</div>
                          <div className='text-xl font-bold'>{day.dayOfMonth}</div>
                          <div className='text-xs text-gray-400'>Tháng {day.month}</div>
                        </Card>
                      ))}
                    </div>
                    <Button icon={<RightOutlined />} size='small' onClick={() => scroll('right')} />
                  </div>
                </div>

                <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <h4 className='text-sm font-semibold mb-3'>
                    Lịch khám ngày {dayjs(props.selectedWorkDate).format('DD/MM/YYYY')}
                  </h4>

                  <div style={{ flex: 1, overflowY: 'auto' }}>
                    {props.isLoadingSlots ? (
                      <div className='flex justify-center items-center h-32'>
                        <Spin size='large' />
                      </div>
                    ) : !props.appointmentSlots || props.appointmentSlots.length === 0 ? (
                      <Empty description='Chưa có lịch khám' />
                    ) : (
                      <div className='grid grid-cols-3 gap-3'>
                        {props.appointmentSlots.map((slot) => (
                          <Card
                            key={slot.slotId}
                            className={getSlotClassName(slot)}
                            onClick={() => handleSlotClick(slot)}
                            size='small'
                            bodyStyle={{ padding: '16px' }}
                          >
                            <div className='text-center'>
                              <ClockCircleOutlined
                                className={`text-lg mb-2 ${slot.status === 'BOOKED' ? 'text-gray-400' : 'text-blue-500'}`}
                              />
                              <div className={`font-semibold ${slot.status === 'BOOKED' ? 'text-gray-400' : ''}`}>
                                {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                              </div>
                              <div className='mt-2'>{getStatusTag(slot.status)}</div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Next Button */}
                <div className='mt-4 pt-3 border-t flex justify-end'>
                  <Button
                    type='primary'
                    icon={<ArrowRightOutlined />}
                    onClick={props.onNext}
                    disabled={isNextButtonDisabled}
                    size='large'
                  >
                    Tiếp theo
                  </Button>
                </div>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default StepSelectAppointmentSlotView
