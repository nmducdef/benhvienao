export interface GetListTrainingCategoryParams {
  keyword?: string
  trainingType?: 'BASIC' | 'SPECIAL'
}

export interface GetListTrainingCategoryResponse {
  categoryId: number
  categoryName: string
  categoryNameEn: string
  trainingType: string
  description: string
  displayOrder: number
  isActive: boolean
  createdAt: string
  imageBase64: string
}

export enum TrainingType {
  BASIC = 'BASIC',
  SPECIAL = 'SPECIAL'
}

export interface CreateTrainingCategoryRequest {
  categoryName: string
  categoryNameEn?: string
  trainingType: TrainingType
  description?: string
  displayOrder?: number
  isActive?: boolean
  image?: File
}

export interface UpdateTrainingCategoryRequest {
  categoryName?: string
  categoryNameEn?: string
  trainingType: TrainingType
  description?: string
  displayOrder?: number
  isActive?: boolean
  image?: File
}
