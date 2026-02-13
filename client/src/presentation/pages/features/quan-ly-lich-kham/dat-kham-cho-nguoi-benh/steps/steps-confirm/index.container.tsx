import { useCreateAppointmentBooking } from '@/presentation/hooks/appointment/useCreateAppointmentBooking'
import { useDatLichChoNguoiBenhContext } from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.context'
import StepConfirmView from '@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/steps/steps-confirm/index.view'

interface Props {
  onBack?: () => void
}

const StepConfirmContainer = ({ onBack }: Props) => {
  const { dataStepAppointmentSlot, dataStepSelectPatient } = useDatLichChoNguoiBenhContext()

  const isNewPatient = dataStepSelectPatient?.patientType === 'NEW'

  const { createAppointmentBooking } = useCreateAppointmentBooking()

  const handleConfirm = () => {
    const appointmentData = {
      slotId: dataStepAppointmentSlot?.slotId,
      patientId: isNewPatient ? null : dataStepSelectPatient?.patientId,
      fullName: isNewPatient
        ? dataStepSelectPatient?.newPatientData?.fullName
        : dataStepSelectPatient?.patientDetail?.Patient_Name,
      phone: isNewPatient
        ? dataStepSelectPatient?.newPatientData?.phone
        : dataStepSelectPatient?.patientDetail?.Telephone,
      email: isNewPatient ? dataStepSelectPatient?.newPatientData?.email : null,
      dateOfBirth: isNewPatient ? dataStepSelectPatient?.newPatientData?.dateOfBirth : null,
      gender: isNewPatient ? dataStepSelectPatient?.newPatientData?.gender : dataStepSelectPatient?.patientDetail?.Sex,
      address: isNewPatient
        ? dataStepSelectPatient?.newPatientData?.address
        : dataStepSelectPatient?.patientDetail?.Address,
      identityCard: isNewPatient ? dataStepSelectPatient?.newPatientData?.identityCard : null,
      reason: dataStepSelectPatient?.reason,
      symptoms: dataStepSelectPatient?.symptoms,
      notes: dataStepSelectPatient?.notes,
      status: 'PENDING',
      patientType: dataStepSelectPatient?.patientType,
      bookedBy: null,
      bookedAt: new Date().toISOString(),
      confirmedAt: null,
      cancelledAt: null,
      cancellationReason: null
    }

    console.log('Appointment Data:', appointmentData)
    createAppointmentBooking(appointmentData)
  }

  return (
    <div>
      <StepConfirmView onBack={onBack} onConfirm={handleConfirm} />
    </div>
  )
}

export default StepConfirmContainer
