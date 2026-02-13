import StepSelectAppointmentSlotContainer from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-select-appointment-slot/index.container'

interface Props {
  onNext?: () => void
  onBack?: () => void
}

const StepSelectAppointmentSlotPage = ({ onNext }: Props) => {
  return (
    <div>
      <StepSelectAppointmentSlotContainer onNext={onNext} />
    </div>
  )
}

export default StepSelectAppointmentSlotPage
