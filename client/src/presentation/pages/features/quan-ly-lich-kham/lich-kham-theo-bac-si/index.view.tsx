import type { GetAppointmentSlotByMonthResponse } from '@/domain/model/Appointment'
import { useIsMobile } from '@/presentation/hooks/useMobile'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import { useLichKhamTheoBacSiContext } from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.context'
import LichKhamChiTietPage from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/lich-kham-chi-tiet/index.page'
import ThemLichKhamContainer from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/them-lich-kham/index.container'
import { LeftOutlined, RightOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar, Button, Col, Form, Input, Row, Select } from 'antd'
import { useEffect, useState } from 'react'

interface Props {
  dataAppointmentSlot?: GetAppointmentSlotByMonthResponse
  centerOptions?: any[]
  doctorData?: any[]
}

const LichKhamTheoBacSiView = ({ dataAppointmentSlot, centerOptions, doctorData }: Props) => {
  const [, { setParams, getParam, setParam }] = useQueryParams()
  const [form] = Form.useForm()
  const { setContext } = useLichKhamTheoBacSiContext()
  const isMobile = useIsMobile()

  const doctorIdParam = getParam('doctorId')
  const monthParam = getParam('month')
  const yearParam = getParam('year')

  const [currentDate, setCurrentDate] = useState(() => {
    if (monthParam && yearParam) {
      return new Date(Number(yearParam), Number(monthParam) - 1, 1)
    }
    return new Date()
  })

  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(() => {
    return doctorIdParam ? Number(doctorIdParam) : null
  })
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const monthNames = [
    'Tháng 1',
    'Tháng 2',
    'Tháng 3',
    'Tháng 4',
    'Tháng 5',
    'Tháng 6',
    'Tháng 7',
    'Tháng 8',
    'Tháng 9',
    'Tháng 10',
    'Tháng 11',
    'Tháng 12'
  ]

  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

  useEffect(() => {
    const centerId = getParam('centerId')
    const keyword = getParam('keyword')

    if (centerId || keyword) {
      form.setFieldsValue({
        centerId: centerId ? Number(centerId) : undefined,
        keyword: keyword || undefined
      })
    }
  }, [])

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay()
  }

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear)
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear)
    const days = []

    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  const hasAppointment = (day: number | null) => {
    if (!day || !dataAppointmentSlot?.slotsByDay) return false
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return dataAppointmentSlot.slotsByDay.some((slot) => slot.date === dateStr && slot.slots && slot.slots.length > 0)
  }

  const getSlotsByDate = (day: number) => {
    if (!dataAppointmentSlot?.slotsByDay) return null
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return dataAppointmentSlot.slotsByDay.find((slot) => slot.date === dateStr)
  }

  const previousMonth = () => {
    const newDate = new Date(currentYear, currentMonth - 1, 1)
    setCurrentDate(newDate)
    setSelectedDay(null)
    setParams({
      month: newDate.getMonth() + 1,
      year: newDate.getFullYear()
    })
  }

  const nextMonth = () => {
    const newDate = new Date(currentYear, currentMonth + 1, 1)
    setCurrentDate(newDate)
    setSelectedDay(null)
    setParams({
      month: newDate.getMonth() + 1,
      year: newDate.getFullYear()
    })
  }

  const goToToday = () => {
    const today = new Date()
    setCurrentDate(today)
    setSelectedDay(null)
    setParams({
      month: today.getMonth() + 1,
      year: today.getFullYear()
    })
  }

  const handleMonthChange = (month: number) => {
    setCurrentDate(new Date(currentYear, month, 1))
    setSelectedDay(null)
    setParam('month', month + 1)
  }

  const handleYearChange = (year: number) => {
    setCurrentDate(new Date(year, currentMonth, 1))
    setSelectedDay(null)
    setParam('year', year)
  }

  const handleDayClick = (day: number | null) => {
    if (day) {
      setSelectedDay(day)
      const slotsData = getSlotsByDate(day)
      setContext((prev) => ({ ...prev, slotDetailByDoctor: slotsData }))
      setIsDrawerOpen(true)
    }
  }

  const handleDoctorClick = (doctorId: number) => {
    setSelectedDoctorId(doctorId)
    setParam('doctorId', doctorId)
  }

  const isToday = (day: number | null) => {
    if (!day) return false
    const today = new Date()
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()
  }

  const isSelected = (day: number | null) => {
    if (!day || !selectedDay) return false
    return day === selectedDay
  }

  const onSearch = (values: any) => {
    setParams({
      centerId: values.centerId || null,
      keyword: values.keyword || null
    })
  }

  const monthOptions = monthNames.map((name, index) => ({
    label: name,
    value: index
  }))

  const yearOptions = []
  const startYear = currentYear - 10
  const endYear = currentYear + 10
  for (let year = startYear; year <= endYear; year++) {
    yearOptions.push({
      label: `Năm ${year}`,
      value: year
    })
  }

  const calendarDays = generateCalendarDays()

  return (
    <div className={`p-2 flex ${isMobile ? 'flex-col' : 'flex-row'} gap-2`} style={{ height: 'calc(100vh - 100px)' }}>
      <div className={`${isMobile ? 'w-full' : 'w-[20%]'} bg-white border rounded-lg shadow-sm`}>
        <div className='p-2 border-b'>
          <h3 className='text-base font-semibold text-gray-800'>Tìm kiếm bác sĩ</h3>
        </div>

        <div className='p-4'>
          <Form layout='vertical' size='small' form={form} onFinish={onSearch}>
            <Form.Item name='centerId' className='mb-3'>
              <Select placeholder='Chọn trung tâm' options={centerOptions} />
            </Form.Item>

            <Form.Item name='keyword' className='mb-3'>
              <Input placeholder='Tên hoặc mã bác sĩ...' prefix={<SearchOutlined className='text-gray-400' />} />
            </Form.Item>

            <Button type='primary' htmlType='submit' block className='bg-blue-600 hover:bg-blue-700'>
              Tìm kiếm
            </Button>
          </Form>
        </div>

        <div className='border-t'>
          <div className='p-4 pb-2'>
            <h4 className='text-sm font-semibold text-gray-700'>Danh sách bác sĩ</h4>
          </div>

          <div
            className={`px-4 pb-4 space-y-2 overflow-y-auto ${isMobile ? 'max-h-[250px]' : 'max-h-[calc(100vh-370px)]'}`}
          >
            {doctorData && doctorData.length > 0 ? (
              doctorData.map((doctor) => (
                <div
                  key={doctor.doctorId}
                  onClick={() => handleDoctorClick(doctor.doctorId)}
                  className={`
              flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all
              ${
                selectedDoctorId === doctor.doctorId
                  ? 'bg-blue-50 border-blue-400 shadow-sm'
                  : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
              }
            `}
                >
                  <Avatar size={44} icon={<UserOutlined />} className='flex-shrink-0 bg-blue-500' />
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-semibold text-gray-900 truncate mb-1'>{doctor.fullName}</p>
                    <p className='text-xs text-gray-500'>{doctor.phone}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className='text-center py-8'>
                <UserOutlined className='text-3xl text-gray-300 mb-2' />
                <p className='text-sm text-gray-400'>Không có bác sĩ</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='flex-1 flex flex-col'>
        <div className='mb-2 flex-shrink-0'>
          <Row gutter={[8, 8]} align='middle' justify='center' className='mb-2'>
            <Col xs={24} sm={12} md={8} lg={5}>
              <div className='flex items-center gap-2'>
                <span className='text-xs font-medium whitespace-nowrap'>Tháng:</span>
                <Select
                  size='small'
                  style={{ width: '100%' }}
                  value={currentMonth}
                  onChange={handleMonthChange}
                  options={monthOptions}
                />
              </div>
            </Col>
            <Col xs={24} sm={12} md={8} lg={5}>
              <div className='flex items-center gap-2'>
                <span className='text-xs font-medium whitespace-nowrap'>Năm:</span>
                <Select
                  size='small'
                  style={{ width: '100%' }}
                  value={currentYear}
                  onChange={handleYearChange}
                  options={yearOptions}
                  showSearch
                />
              </div>
            </Col>
          </Row>

          <Row gutter={[8, 8]} align='middle' justify='space-between'>
            <Col>
              <div className='flex gap-1'>
                <Button size='small' onClick={previousMonth} icon={<LeftOutlined />} />
                <Button size='small' onClick={nextMonth} icon={<RightOutlined />} />
              </div>
            </Col>

            <Col>
              <div className='text-center'>
                <h2 className={`${isMobile ? 'text-sm' : 'text-base'} font-bold text-gray-800 m-0`}>
                  {monthNames[currentMonth]} năm {currentYear}
                </h2>
              </div>
            </Col>

            <Col className='flex items-center gap-2'>
              <Button type='primary' size='small' onClick={goToToday}>
                Hôm nay
              </Button>
              <ThemLichKhamContainer />
            </Col>
          </Row>
        </div>

        <div className='flex-1 overflow-auto'>
          <div className='border rounded-lg overflow-hidden bg-white'>
            <div className='grid grid-cols-7 bg-blue-50 border-b'>
              {dayNames.map((day, index) => (
                <div
                  key={index}
                  className={`py-1 px-1 text-center font-semibold text-xs border-r last:border-r-0 ${
                    index === 0 ? 'text-red-600' : 'text-gray-700'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            <div className='grid grid-cols-7'>
              {calendarDays.map((day, index) => {
                const isTodayDay = isToday(day)
                const isSelectedDay = isSelected(day)
                const hasSlot = hasAppointment(day)

                return (
                  <div
                    key={index}
                    className={`${isMobile ? 'min-h-[50px]' : 'min-h-[70px]'} p-1 border-b border-r last:border-r-0 transition-all ${
                      !day ? 'bg-gray-50' : 'bg-white hover:bg-blue-50 cursor-pointer'
                    } ${isTodayDay ? 'bg-blue-100' : ''} ${
                      isSelectedDay && !isTodayDay ? 'ring-2 ring-blue-500 ring-inset' : ''
                    } ${isSelectedDay && isTodayDay ? 'ring-2 ring-green-500 ring-inset' : ''} ${
                      hasSlot ? 'bg-green-50' : ''
                    }`}
                    onClick={() => handleDayClick(day)}
                  >
                    {day && (
                      <div className='h-full flex flex-col'>
                        <div
                          className={`text-xs font-medium mb-0.5 ${
                            index % 7 === 0 ? 'text-red-600' : 'text-gray-700'
                          } ${isTodayDay || isSelectedDay ? 'font-bold' : ''}`}
                        >
                          {day}
                          {isTodayDay && !isMobile && (
                            <span className='ml-1 text-[10px] bg-blue-500 text-white px-1 py-0.5 rounded'>Nay</span>
                          )}
                          {hasSlot && (
                            <div className='mt-1'>
                              <span className='text-[10px] bg-green-500 text-white px-1 py-0.5 rounded'>
                                {isMobile ? '✓' : 'Có lịch'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className='mt-2 p-2 bg-gray-50 rounded flex-shrink-0'>
          <h4 className='font-semibold text-xs mb-1'>Chú thích:</h4>
          <div className='flex flex-wrap gap-2 text-[10px]'>
            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-blue-100 rounded border'></div>
              <span>Hôm nay</span>
            </div>
            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-white ring-2 ring-blue-500 ring-inset rounded border'></div>
              <span>Ngày đã chọn</span>
            </div>
            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-blue-100 ring-2 ring-green-500 ring-inset rounded border'></div>
              <span>Hôm nay + Đã chọn</span>
            </div>
            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-green-50 rounded border'></div>
              <span>Ngày có lịch khám</span>
            </div>
            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-gray-50 rounded border'></div>
              <span>Ngày ngoài tháng</span>
            </div>
          </div>
        </div>
      </div>

      <LichKhamChiTietPage open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  )
}

export default LichKhamTheoBacSiView
