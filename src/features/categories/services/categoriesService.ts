import {
  CATEGORY_STATUS_ACTIVE,
  CATEGORY_STATUS_INACTIVE,
  type CategoryResponse,
  type CreateCategoryRequest,
  type UpdateCategoryRequest,
} from '../types'

let categories: CategoryResponse[] = [
  { id: 1, name: 'Sacos de polipropileno', description: 'Producto terminado principal', status: CATEGORY_STATUS_ACTIVE },
  { id: 2, name: 'Hilo crudo', description: 'Materia prima para telares', status: CATEGORY_STATUS_ACTIVE },
  { id: 3, name: 'Retazos', description: null, status: CATEGORY_STATUS_INACTIVE },
]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const categoriesService = {
  async getCategories(): Promise<CategoryResponse[]> {
    await delay(300)
    return categories
  },

  async createCategory(data: CreateCategoryRequest): Promise<CategoryResponse[]> {
    await delay(200)
    const nextId = categories.length ? Math.max(...categories.map((c) => c.id)) + 1 : 1
    categories = [...categories, { id: nextId, status: CATEGORY_STATUS_ACTIVE, ...data }]
    return categories
  },

  async updateCategory(id: number, data: UpdateCategoryRequest): Promise<CategoryResponse[]> {
    await delay(200)
    categories = categories.map((c) => (c.id === id ? { ...c, ...data } : c))
    return categories
  },

  async setStatus(id: number, status: number): Promise<CategoryResponse[]> {
    await delay(150)
    categories = categories.map((c) => (c.id === id ? { ...c, status } : c))
    return categories
  },

  async softDelete(id: number): Promise<CategoryResponse[]> {
    await delay(150)
    categories = categories.map((c) => (c.id === id ? { ...c, status: CATEGORY_STATUS_INACTIVE } : c))
    return categories
  },
}
