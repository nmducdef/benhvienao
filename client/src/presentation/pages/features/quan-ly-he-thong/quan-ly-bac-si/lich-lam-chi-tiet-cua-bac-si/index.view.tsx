import { Drawer, Badge, Empty, Spin, DatePicker, Button } from 'antd'
import { ClockCircleOutlined, CalendarOutlined, SearchOutlined } from '@ant-design/icons'
import type { Schedule } from '@/domain/model/DoctorWorkingTime'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

interface Props {
    open: boolean
    onClose: () => void
    doctorName?: string
    loading?: boolean
    schedule?: Schedule[]
    weekStart?: string
    weekEnd?: string
    fromDate?: string
    toDate?: string
    onChangeDate?: (fromDate?: string, toDate?: string) => void
    onSearch?: () => void
}

const LichLamChiTietCuaBacSiView = ({
    open,
    onClose,
    doctorName,
    loading = false,
    schedule = [],
    weekStart,
    weekEnd,
    fromDate,
    toDate,
    onChangeDate,
    onSearch
}: Props) => {
    const getShiftLabel = (shift: string) =>
        (({ MORNING: 'Sáng', AFTERNOON: 'Chiều', EVENING: 'Tối' }) as Record<string, string>)[shift] || shift

    const getShiftColor = (shift: string) =>
        (
            ({
                MORNING: 'bg-blue-50 border-blue-200 text-blue-700',
                AFTERNOON: 'bg-orange-50 border-orange-200 text-orange-700',
                EVENING: 'bg-purple-50 border-purple-200 text-purple-700'
            }) as Record<string, string>
        )[shift] || 'bg-gray-50 border-gray-200 text-gray-700'

    const formatTime = (time: string) => time.substring(0, 5)
    const formatDate = (dateStr: string) => dayjs(dateStr).format('DD/MM')

    return (
        <Drawer
            title={
                <div className='space-y-2'>
                    <div className='text-base font-semibold'>{doctorName || 'Bác sĩ'}</div>

                    <div className='flex items-center gap-2'>
                        <RangePicker
                            value={fromDate && toDate ? [dayjs(fromDate), dayjs(toDate)] : undefined}
                            format='DD/MM/YYYY'
                            onChange={(dates) =>
                                onChangeDate?.(dates?.[0]?.format('YYYY-MM-DD'), dates?.[1]?.format('YYYY-MM-DD'))
                            }
                            allowClear
                            size='small'
                        />
                        <Button type='primary' icon={<SearchOutlined />} size='small' onClick={onSearch}>
                            Tìm
                        </Button>
                    </div>

                    {weekStart && weekEnd && (
                        <div className='text-xs text-gray-500'>
                            <CalendarOutlined className='mr-1' />
                            {formatDate(weekStart)} - {formatDate(weekEnd)}
                        </div>
                    )}
                </div>
            }
            placement='right'
            onClose={onClose}
            open={open}
            width={520}
        >
            {loading ? (
                <div className='flex justify-center items-center h-64'>
                    <Spin size='large' />
                </div>
            ) : schedule.length === 0 ? (
                <Empty description='Không có lịch làm việc' />
            ) : (
                <div className='space-y-3'>
                    {schedule.map((day) => (
                        <div key={day.date} className='border rounded-lg p-3'>
                            <div className='flex justify-between mb-2'>
                                <div className='flex gap-2'>
                                    <span className='font-medium'>{day.dayOfWeek}</span>
                                    <span className='text-sm text-gray-500'>{formatDate(day.date)}</span>
                                </div>
                                {day.shifts.length > 0 && <Badge count={day.shifts.length} />}
                            </div>

                            {day.shifts.length === 0 ? (
                                <div className='text-sm text-gray-400 italic'>Không có ca làm việc</div>
                            ) : (
                                <div className='space-y-2'>
                                    {day.shifts.map((shift) => (
                                        <div
                                            key={shift.workingTimeId}
                                            className={`flex justify-between p-2 rounded border ${getShiftColor(
                                                shift.workShift
                                            )}`}
                                        >
                                            <div className='flex gap-2 items-center'>
                                                <ClockCircleOutlined />
                                                <span className='text-sm font-medium'>
                                                    {getShiftLabel(shift.workShift)}
                                                </span>
                                            </div>
                                            <span className='text-sm font-mono'>
                                                {formatTime(shift.startTime)} - {formatTime(shift.endTime)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Drawer>
    )
}

export default LichLamChiTietCuaBacSiView
