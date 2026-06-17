import type { CategoryResponse } from '../types'

export type CategoryFormState = {
  name: string
  description: string
}

export type CategoryRowProps = {
  category: CategoryResponse
  onEdit: (category: CategoryResponse) => void
  onToggleStatus: (category: CategoryResponse) => void
  onDelete: (category: CategoryResponse) => void
}

export type CategoryFormProps = {
  form: CategoryFormState
  isEditing: boolean
  isSaving: boolean
  onChange: <K extends keyof CategoryFormState>(key: K, value: CategoryFormState[K]) => void
  onSubmit: () => void
  onCancel: () => void
}
