export const CATEGORY_STATUS_ACTIVE = 1
export const CATEGORY_STATUS_INACTIVE = 0

export type CategoryResponse = {
  id: number
  name: string
  description: string | null
  status: number
}

export type CreateCategoryRequest = {
  name: string
  description: string | null
}

export type UpdateCategoryRequest = {
  name: string
  description: string | null
}
