export interface GetDoctorsParams {
  limit?: number
  keyword?: string
  pagesByCenter?: Record<number, number>
}

export interface CreateDoctorRequest {
  username: string
  password: string
  fullName: string
  phone?: string
  centerId: number
  email?: string
  doctorCode?: string
}

export interface Doctor {
  doctorId: number
  doctorCode: string
  userId: number
  fullName: string
  phone: string
  email: string
  centerId: null | number
  centerName: null | string
}

export interface GetDoctorsResponse {
  centerId: number
  centerName: string
  page: number
  limit: number
  total: number
  totalPages: number
  count: number
  hasPrevPage: boolean
  hasNextPage: boolean
  doctors: Doctor[]
}

export interface GetAllDoctorParams {
  centerId?: number
  keyword?: string
}

export type GetAllDoctorResponse = Doctor[]

export interface GetDoctorsByCenterParams {
  centerId: number
  keyword?: string
  page?: number
  limit?: number
}

export interface GetDoctorsByCenterResponse {
  centerId: number
  page: number
  limit: number
  total: number
  totalPages: number
  doctors: {
    doctorId: number
    doctorCode: string
    userId: number
    fullName: string
    phone: string
    email: string
    centerId: number
    centerName: string
    createdAt: string
    updatedAt: null
  }[]
}

export interface UpdateDoctorRequest {
  fullName?: string
  email?: string
  phone?: string
  doctorCode?: string
}

export interface DetailDoctorResponse {
  doctorId: number
  doctorCode: string
  userId: number
  fullName: string
  phone: string
  email: string
  centerId: number
  centerName: string
  createdAt: string
  updatedAt: string
}
