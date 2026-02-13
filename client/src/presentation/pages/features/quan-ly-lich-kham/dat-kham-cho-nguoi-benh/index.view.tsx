// DatKhamChoNguoiBenhView
import { Typography, Steps, Row, Col } from 'antd'
import { UserOutlined, CalendarOutlined, FileTextOutlined } from '@ant-design/icons'
import { useMemo } from 'react'
import StepSelectPatientPage from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-select-patient/index.page'
import StepSelectAppointmentSlotPage from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-select-appointment-slot/index.page'
import StepConfirmPage from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-confirm/index.page'
import { useDatLichChoNguoiBenhContext } from './index.context'

const { Title } = Typography

const DatKhamChoNguoiBenhView = () => {
  const { currentStep = 0, setContext } = useDatLichChoNguoiBenhContext()

  const steps = [
    {
      title: 'Tìm kiếm bệnh nhân',
      icon: <UserOutlined />,
      description: 'Nhập thông tin bệnh nhân'
    },
    {
      title: 'Chọn thời gian',
      icon: <CalendarOutlined />,
      description: 'Chọn slot khám'
    },
    {
      title: 'Xác nhận',
      icon: <FileTextOutlined />,
      description: 'Lý do khám và xác nhận'
    }
  ]

  const navigationHandlers = useMemo(
    () => ({
      nextStep: () => {
        setContext((prev) => ({
          ...prev,
          currentStep: Math.min((prev.currentStep || 0) + 1, 2)
        }))
      },
      prevStep: () => {
        setContext((prev) => ({
          ...prev,
          currentStep: Math.max((prev.currentStep || 0) - 1, 0)
        }))
      },
      goToStep: (step: number) => {
        setContext((prev) => ({
          ...prev,
          currentStep: Math.max(0, Math.min(step, 2))
        }))
      }
    }),
    [setContext]
  )

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <StepSelectPatientPage onNext={navigationHandlers.nextStep} />
      case 1:
        return (
          <StepSelectAppointmentSlotPage onNext={navigationHandlers.nextStep} onBack={navigationHandlers.prevStep} />
        )
      case 2:
        return <StepConfirmPage onBack={navigationHandlers.prevStep} />
      default:
        return null
    }
  }

  return (
    <div className='p-4'>
      <Title level={3}>Đặt khám cho người bệnh</Title>

      <Row gutter={20} className='mt-2'>
        <Col xs={24} lg={6}>
          <div className='bg-white p-4 rounded-lg shadow-lg'>
            <Steps current={currentStep} direction='vertical' items={steps} onChange={navigationHandlers.goToStep} />
          </div>
        </Col>

        <Col xs={24} lg={18}>
          <div className='bg-white p-3 rounded-lg shadow-lg min-h-[500px]'>
            <Title level={4}>
              Bước {currentStep + 1}: {steps[currentStep].title}
            </Title>
            <div className='mt-4'>{renderStepContent()}</div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default DatKhamChoNguoiBenhView
