import StepSelectPatientContainer from './index.container'

interface Props {
  onNext?: () => void
}

const StepSelectPatientPage = ({ onNext }: Props) => {
  return <StepSelectPatientContainer onNext={onNext} />
}

export default StepSelectPatientPage
