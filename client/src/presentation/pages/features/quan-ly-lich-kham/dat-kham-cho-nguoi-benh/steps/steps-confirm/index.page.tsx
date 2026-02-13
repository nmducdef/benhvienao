import StepConfirmContainer from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-confirm/index.container'

interface Props {
  onBack?: () => void
}

const StepConfirmPage = ({ onBack }: Props) => {
  return (
    <div>
      <StepConfirmContainer onBack={onBack} />
    </div>
  )
}

export default StepConfirmPage
