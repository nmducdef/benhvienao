export interface GetAppointmentSlotByMonthParams {
  doctorId: number
  month: number
  year: number
}

export interface GetAppointmentSlotByMonthResponse {
  month: number
  year: number
  doctorId: number
  totalSlots: number
  availableSlots: number
  bookedSlots: number
  slotsByDay: {
    date: string
    slots: {
      id: number
      doctorId: number
      centerId: number
      workDate: string
      startTime: string
      endTime: string
      status: string
      lockedBy: null
      lockedAt: null
      createdAt: string
    }[]
  }[]
}

export interface GetDetailAppointmentSlotParams {
  slotId: number
}

export interface GetDetailAppointmentSlotResponse {
  slot: {
    id: number
    doctorId: number
    centerId: number
    workDate: string
    startTime: string
    endTime: string
    status: string
    lockedBy: null
    lockedAt: null
    createdAt: string
  }
  appointment: {
    appointmentId: number
    patientId: number
    fullName: string
    phone: string
    email: string
    dateOfBirth: string
    gender: boolean
    address: string
    identityCard: string
    reason: string
    symptoms: string
    notes: string
    status: string
    patientType: string
    bookedBy: number
    bookedAt: string
    confirmedAt: null
    createdAt: string
  }
}

export interface GetAppointmentSlotByDoctorParams {
  doctorId: number
  workDate: string
}

export interface GetAppointmentSlotByDoctorResponse {
  slotId: number
  startTime: string
  endTime: string
  status: string
}

export interface CreateAppointmentBookingRequest {
  slotId: number
  patientId: number | null
  fullName: string
  phone: string
  email: string | null
  dateOfBirth: string | null
  gender: boolean
  address: string | null
  identityCard: string | null
  reason: string | null
  symptoms: string | null
  notes: string | null
  patientType: 'EXISTING' | 'NEW'
}
