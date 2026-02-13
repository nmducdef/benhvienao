export interface GetListScheduleDoctorParams {
  doctorId: number
  fromDate?: string
  toDate?: string
}

export interface Schedule {
  date: string
  dayOfWeek: string
  shifts: {
    workingTimeId: number
    workShift: string
    startTime: string
    endTime: string
  }[]
}

export interface ListScheduleDoctorResponse {
  doctorId: number
  weekStart: string
  weekEnd: string
  schedule: Schedule[]
}

export interface RegisterScheduleRequest {
  doctorId: number
  workDate: string
  workShift: string
  startTime: string
  endTime: string
}
