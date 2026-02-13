import type { Meta } from '@/application/dto/response/ResponseCommon'

export interface QueryPatients {
  page?: number
  limit?: number
  pid?: string
  patientName?: string
  sex?: boolean
}

export interface Patient {
  Patient_ID: number
  PID: string
  Patient_Name: string
  Address: string
  YEAR_BIRTH: number
  Sex: boolean
  DOB: string
  IdentifyNum: string
  Email: string
  Telephone: string
  Real_Patient_Name: string
  Real_Patient_Code: string
  PassportNo: null
  Country_Id: null
  DiaChiLamViec: string
  CanNang: number
  ChieuCao: number
  BMI: number
  Diagnostic: string
  Diagnostic_Addition: string
  Comment: string
  ObjectType: null
  User_ID: null
  Organization_ID: null
  Position_ID: null
  DATEUPDATE: string
  DinhDanhCaNhan_Id: null
  ObjectOriginal_Id: null
  Status_Display: boolean
}

export interface CreatePatientRequest {
  Patient_Name: string
  Sex: boolean
  CenterID: number
  ProvinceID?: number
  DistrictID?: number
  Address?: string
  YEAR_BIRTH?: number
  DOB?: string
  IdentifyNum?: string
  Email?: string
  Telephone?: string
  Real_Patient_Name?: string
  Real_Patient_Code?: string
  PassportNo?: string
  Country_Id?: number
  DiaChiLamViec?: string
  CanNang?: number
  ChieuCao?: number
  BMI?: number
  Diagnostic?: string
  Diagnostic_Addition?: string
  Comment?: string
  ObjectType?: number
  Organization_ID?: number
  Position_ID?: number
  DinhDanhCaNhan_Id?: number
  ObjectOriginal_Id?: number
}

export interface PatientsResponse {
  data: Patient[]
  meta: Meta
}

export interface PatientByCenter {
  Patient_ID: number
  PID: string
  Patient_Name: string
  Address: string
  YEAR_BIRTH: number
  Sex: boolean
  DOB: string
  IdentifyNum: string
  Email: string
  Telephone: string
  Real_Patient_Name: string
  Real_Patient_Code: string
  PassportNo: null
  Country_Id: null
  DiaChiLamViec: string
  CanNang: number
  ChieuCao: number
  BMI: number
  Diagnostic: string
  Diagnostic_Addition: string
  Comment: string
  ObjectType: null
  User_ID: null
  Organization_ID: null
  Position_ID: null
  DATEUPDATE: string
  DinhDanhCaNhan_Id: null
  ObjectOriginal_Id: null
  CenterID: number
  ProvinceID: null
  DistrictID: null
  Status_Display: boolean
  CenterName: string
}

export interface PatientByCenterResponse {
  data: PatientByCenter[]
  meta: Meta
}

export interface PatientByCenterParams {
  page?: number
  limit?: number
  pid?: string
  patientName?: string
  sex?: boolean
}

export interface DetailPatientByIdResponse {
  Patient_ID: number
  PID: string
  Patient_Name: string
  Address: string
  YEAR_BIRTH: number
  Sex: boolean
  DOB: string
  IdentifyNum: string
  Email: string
  Telephone: string
  Real_Patient_Name: null
  Real_Patient_Code: null
  PassportNo: string
  Country_Id: null
  DiaChiLamViec: string
  CanNang: number
  ChieuCao: number
  BMI: number
  Diagnostic: string
  Diagnostic_Addition: string
  Comment: string
  ObjectType: null
  User_ID: string
  Organization_ID: null
  Position_ID: null
  DATEUPDATE: string
  DinhDanhCaNhan_Id: null
  ObjectOriginal_Id: null
  CenterID: number
  ProvinceID: number
  DistrictID: number
  Status_Display: boolean
  CenterName: string
  ProvinceName: string
  DistrictName: string
  ProvinceCode: string
  DistrictCode: string
}

export interface UpdatePatientRequest {
  Patient_Name?: string
  Address?: string
  YEAR_BIRTH?: number
  Sex?: boolean
  DOB?: string
  Telephone?: string
  Email?: string
  Diagnostic?: string
  Diagnostic_Addition?: string
  Comment?: string
  CenterID?: number
}
