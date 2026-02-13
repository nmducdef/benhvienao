import type { Meta } from '@/application/dto/response/ResponseCommon'

export interface QueryCenters {
  page?: number
  limit?: number
  centerName?: string
  phone?: string
}

export interface Center {
  CenterID: number
  CenterName: string
  Address: string
  Phone: string
  Email: string
  Status: string
  CreatedAt: string
  ProvinceID: number
  DistrictID: number
  ProvinceName: string
  DistrictName: string
  ProvinceCode: string
  DistrictCode: string
}

export interface CentersResponse {
  data: Center[]
  meta: Meta
}

export interface CreateCenterRequest {
  centerName: string
  address?: string
  phone?: string
  email?: string
  provinceID: number
  districtID: number
}

export interface UpdateCenterRequest {
  centerName?: string
  address?: string
  phone?: string
  email?: string
  provinceId?: number
  districtId?: number
}
