export interface Survey {
  Survey_ID: number
  Survey_Code: string
  Survey_Name: string
  Parent_Code: string
  intOrder: number
  Survey_Type: number
  sDesc: string
  hien_thi: number
}

export type SurveyResponse = Survey[]
