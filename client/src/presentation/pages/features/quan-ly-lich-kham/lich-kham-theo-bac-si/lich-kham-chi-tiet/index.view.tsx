import { useLichKhamTheoBacSiContext } from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.context'
import { Drawer, Card, Tag, Empty, Divider } from 'antd'
import { ClockCircleOutlined, CalendarOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import ThongTinLichSuKhamChiTietPage from '@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/thong-tin-lich-kham-chi-tiet/index.page'
import useQueryParams from '@/presentation/hooks/useSearchParams'

interface Props {
  open: boolean
  onClose: () => void
}

const LichKhamChiTietView = ({ open, onClose }: Props) => {
  const { slotDetailByDoctor } = useLichKhamTheoBacSiContext()
  const [, { getParam, setParam, removeParam }] = useQueryParams()

  const slotId = getParam('slotId')

  const slots = slotDetailByDoctor?.slots

  const selectedSlot = useMemo(() => {
    if (!open || !slotId || !slots || slots.length === 0) return null
    return slots.find((slot: any) => String(slot.id) === String(slotId)) || null
  }, [open, slotId, slots])

  const isSlotDetailOpen = open && !!slotId && !!selectedSlot

  const handleSlotClick = (slot: any) => {
    setParam('slotId', slot.id)
  }

  const handleCloseSlotDetail = () => {
    removeParam('slotId')
  }

  const handleCloseParent = () => {
    removeParam('slotId')
    onClose()
  }

  if (!slotDetailByDoctor) {
    return (
      <Drawer title='Chi tiết lịch khám' placement='right' onClose={handleCloseParent} open={open} width={720}>
        <Empty description='Không có dữ liệu lịch khám' />
      </Drawer>
    )
  }

  return (
    <>
      <Drawer
        className='[&_.ant-drawer-content]:!rounded-md [&_.ant-drawer-right>.ant-drawer-content-wrapper]:!top-[10px]'
        title='Chi tiết lịch khám'
        placement='right'
        onClose={handleCloseParent}
        open={open}
        width={720}
        afterOpenChange={(isOpen) => {
          if (!isOpen) {
            removeParam('slotId')
          }
        }}
      >
        <div className='space-y-4'>
          <div className='bg-blue-50 p-3 rounded-lg'>
            <div className='flex items-center gap-2 text-blue-700'>
              <CalendarOutlined className='text-lg' />
              <span className='font-semibold text-base'>Ngày: {slotDetailByDoctor.date}</span>
            </div>
          </div>

          <Divider className='my-3'>Danh sách ca khám ({slotDetailByDoctor.slots?.length || 0} ca)</Divider>

          {slotDetailByDoctor.slots && slotDetailByDoctor.slots.length > 0 ? (
            <div className='space-y-3'>
              {slotDetailByDoctor.slots.map((slot: any) => (
                <Card
                  key={slot.id}
                  size='small'
                  className='shadow-sm hover:shadow-md transition-shadow cursor-pointer'
                  onClick={() => handleSlotClick(slot)}
                >
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <ClockCircleOutlined className='text-blue-500 text-lg' />
                      <div>
                        <div className='font-semibold text-base'>
                          {dayjs(slot.startTime, 'HH:mm:ss').format('HH:mm')} -{' '}
                          {dayjs(slot.endTime, 'HH:mm:ss').format('HH:mm')}
                        </div>
                        <div className='text-xs text-gray-500'>Click để xem chi tiết</div>
                      </div>
                    </div>
                    <Tag color={slot.status === 'AVAILABLE' ? 'green' : 'red'}>
                      {slot.status === 'AVAILABLE' ? 'Còn trống' : 'Đã đặt'}
                    </Tag>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Empty description='Không có ca khám nào' />
          )}
        </div>
      </Drawer>

      {isSlotDetailOpen && <ThongTinLichSuKhamChiTietPage open={true} onClose={handleCloseSlotDetail} />}
    </>
  )
}

export default LichKhamChiTietView
