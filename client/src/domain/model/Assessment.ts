export interface CreateAssessmentCategoryRequest {
  categoryName: string
  categoryNameEn?: string
  description?: string
  displayOrder?: number
  isActive?: boolean
}

export interface CreateAssessmentSubcategoryRequest {
  categoryId: number
  subcategoryName: string
  subcategoryNameEn?: string
  description?: string
  measurementUnit?: string
  displayOrder?: number
  isActive?: boolean
}

export interface GetAssessmentCategoryParams {
  keyword?: string
}

export interface GetAssessmentCategoryResponse {
  categoryId: number
  categoryName: string
  categoryNameEn: string
  description: string
  displayOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface GetAssessmentSubCategoryParams {
  keyword?: string
}

export interface GetAssessmentSubCategoryResponse {
  subcategoryId: number
  categoryId: number
  subcategoryName: string
  subcategoryNameEn: null
  description: string
  measurementUnit: null
  displayOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: null
  levels: SubCategoryLevel[]
}

export interface SubCategoryLevel {
  levelId: number
  subcategoryId: number
  levelName: string
  levelNameEn: string
  description: string
  minScore: null
  maxScore: null
  colorCode: string
  severity: number
  displayOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: null
}
