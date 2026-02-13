export interface GetDocumentByPatientParams {
  CenterID?: number
  Patient_ID?: number
  FromDate?: string
  ToDate?: string
  PatientPage?: number
  PatientLimit?: number
  BatchPage?: number
  BatchLimit?: number
}

export interface PatientPagination {
  CurrentPage: number
  TotalPages: number
  TotalPatients: number
  Limit: number
}

export interface BatchPagination {
  CurrentPage: number
  TotalPages: number
  TotalBatches: number
  Limit: number
}

export interface File {
  Document_ID: number
  FileName: string
  FilePath: string
  FileSize: string
  FileExtension: string
  MimeType: string
  DocumentType: string
}

export interface Batch {
  BatchID: string
  Patient_ID: number
  CenterID: number
  Title: string
  Description: string
  VisitDate: string
  CreatedAt: string
  TotalFiles: number
  TotalSize: string
  Files: File[]
}

export interface Patient {
  Patient_ID: number
  Patient_Name: string
  Patient_Telephone: string
  Patient_PID: string
  BatchPagination: BatchPagination
  Batches: Batch[]
}

export interface GetDocumentByPatient {
  CenterID: number
  CenterName: string
  CenterAddress: string
  PatientPagination: PatientPagination
  Patients: Patient[]
}

export type GetDocumentByPatientResponse = GetDocumentByPatient[]

export interface CreatePatientDocumentRequest {
  Patient_ID: string
  CenterID: string
  Title: string
  Description: string
  VisitDate: string
  files: File[]
}

export interface GetPatientWithDocumentsParmas {
  CenterID?: number
  PatientName?: string
  FromDate?: string
  ToDate?: string
  Page?: number
  Limit?: number
}

export interface UploadFileToBatchRequest {
  files: File[]
}
