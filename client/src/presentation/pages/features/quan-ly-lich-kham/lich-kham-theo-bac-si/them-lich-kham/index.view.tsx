import { Button, DatePicker, Form, Modal, Select, TimePicker, Checkbox } from 'antd'
import { useState } from 'react'
import dayjs from 'dayjs'

interface Props {
  centerOptions?: any[]
  doctorOptions?: any[]
  onCenterChange?: (centerId: number) => void
  doctorLoading?: boolean
  onSubmit?: (payloads: any[]) => void
}

const ThemLichKhamView = ({
  centerOptions = [],
  doctorOptions = [],
  onCenterChange,
  doctorLoading,
  onSubmit
}: Props) => {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const handleSubmit = (values: any) => {
    const payloads: any[] = []

    if (values.workShifts?.includes('MORNING')) {
      payloads.push({
        doctorId: values.doctorId,
        workDate: dayjs(values.appointmentDate).format('YYYY-MM-DD'),
        workShift: 'MORNING',
        startTime: values.morningStartTime.format('HH:mm'),
        endTime: values.morningEndTime.format('HH:mm')
      })
    }

    if (values.workShifts?.includes('AFTERNOON')) {
      payloads.push({
        doctorId: values.doctorId,
        workDate: dayjs(values.appointmentDate).format('YYYY-MM-DD'),
        workShift: 'AFTERNOON',
        startTime: values.afternoonStartTime.format('HH:mm'),
        endTime: values.afternoonEndTime.format('HH:mm')
      })
    }

    onSubmit?.(payloads)
    form.resetFields()
    setOpen(false)
  }

  return (
    <>
      <Button
        size='small'
        className='bg-green-600 !border-none hover:!text-white text-white hover:!bg-green-700'
        onClick={() => setOpen(true)}
      >
        Lên lịch
      </Button>

      <Modal title='Lên lịch khám' open={open} onCancel={() => setOpen(false)} footer={null} width={720} centered>
        <div className='p-4'>
          <Form
            form={form}
            layout='vertical'
            onFinish={handleSubmit}
            initialValues={{
              morningStartTime: dayjs('08:00', 'HH:mm'),
              morningEndTime: dayjs('12:00', 'HH:mm'),
              afternoonStartTime: dayjs('13:00', 'HH:mm'),
              afternoonEndTime: dayjs('18:00', 'HH:mm')
            }}
          >
            <Form.Item
              label='Chọn trung tâm'
              name='CenterID'
              rules={[{ required: true, message: 'Vui lòng chọn trung tâm' }]}
            >
              <Select
                placeholder='Chọn trung tâm'
                options={centerOptions}
                onChange={(value) => {
                  onCenterChange?.(value)
                  form.setFieldsValue({ doctorId: undefined })
                }}
              />
            </Form.Item>

            <Form.Item label='Bác sĩ' name='doctorId' rules={[{ required: true, message: 'Vui lòng chọn bác sĩ' }]}>
              <Select
                placeholder='Chọn bác sĩ'
                options={doctorOptions}
                loading={doctorLoading}
                disabled={!doctorOptions.length}
              />
            </Form.Item>

            <Form.Item
              label='Ngày khám'
              name='appointmentDate'
              rules={[{ required: true, message: 'Vui lòng chọn ngày khám' }]}
            >
              <DatePicker className='w-full' format='DD/MM/YYYY' />
            </Form.Item>

            <Form.Item
              label='Ca làm việc'
              name='workShifts'
              rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 ca' }]}
            >
              <Checkbox.Group className='w-full'>
                <div className='grid grid-cols-2 gap-4'>
                  <div className='border rounded-lg p-4'>
                    <Checkbox value='MORNING' className='font-semibold'>
                      Ca sáng
                    </Checkbox>

                    <div className='mt-3 grid grid-cols-2 gap-2'>
                      <Form.Item name='morningStartTime' noStyle>
                        <TimePicker className='w-full' format='HH:mm' minuteStep={5} />
                      </Form.Item>

                      <Form.Item name='morningEndTime' noStyle>
                        <TimePicker className='w-full' format='HH:mm' minuteStep={5} />
                      </Form.Item>
                    </div>
                  </div>

                  <div className='border rounded-lg p-4'>
                    <Checkbox value='AFTERNOON' className='font-semibold'>
                      Ca chiều
                    </Checkbox>

                    <div className='mt-3 grid grid-cols-2 gap-2'>
                      <Form.Item name='afternoonStartTime' noStyle>
                        <TimePicker className='w-full' format='HH:mm' minuteStep={5} />
                      </Form.Item>

                      <Form.Item name='afternoonEndTime' noStyle>
                        <TimePicker className='w-full' format='HH:mm' minuteStep={5} />
                      </Form.Item>
                    </div>
                  </div>
                </div>
              </Checkbox.Group>
            </Form.Item>

            <div className='flex justify-end gap-2 mt-4'>
              <Button onClick={() => setOpen(false)}>Hủy</Button>
              <Button type='primary' htmlType='submit' className='bg-green-600'>
                Xác nhận
              </Button>
            </div>
          </Form>
        </div>
      </Modal>
    </>
  )
}

export default ThemLichKhamView
