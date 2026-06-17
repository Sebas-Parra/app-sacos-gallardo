import { useCallback, useEffect, useMemo, useState } from 'react'
import { categoriesService } from '../services/categoriesService'
import { CATEGORY_STATUS_ACTIVE, type CategoryResponse } from '../types'
import type { CategoryFormState } from '../representations'

const initialFormState: CategoryFormState = { name: '', description: '' }

export function useCategories() {
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<CategoryResponse | null>(null)
  const [form, setForm] = useState<CategoryFormState>(initialFormState)

  const load = useCallback(() => {
    categoriesService.getCategories().then((result) => {
      setCategories(result)
      setIsLoading(false)
    })
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const openCreate = useCallback(() => {
    setEditingCategory(null)
    setForm(initialFormState)
    setModalOpen(true)
  }, [])

  const openEdit = useCallback((category: CategoryResponse) => {
    setEditingCategory(category)
    setForm({ name: category.name, description: category.description ?? '' })
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setEditingCategory(null)
  }, [])

  const updateForm = useCallback(
    <K extends keyof CategoryFormState>(key: K, value: CategoryFormState[K]) => {
      setForm((previous) => ({ ...previous, [key]: value }))
    },
    [],
  )

  const handleSave = useCallback(async () => {
    if (!form.name.trim()) return
    setIsSaving(true)
    const payload = { name: form.name.trim(), description: form.description.trim() || null }
    const result = editingCategory
      ? await categoriesService.updateCategory(editingCategory.id, payload)
      : await categoriesService.createCategory(payload)
    setCategories(result)
    setIsSaving(false)
    setModalOpen(false)
    setEditingCategory(null)
  }, [editingCategory, form])

  const handleToggleStatus = useCallback(async (category: CategoryResponse) => {
    const nextStatus = category.status === CATEGORY_STATUS_ACTIVE ? 0 : CATEGORY_STATUS_ACTIVE
    const result = await categoriesService.setStatus(category.id, nextStatus)
    setCategories(result)
  }, [])

  const handleDelete = useCallback(async (category: CategoryResponse) => {
    const result = await categoriesService.softDelete(category.id)
    setCategories(result)
  }, [])

  const filteredCategories = useMemo(() => {
    return categories
      .filter((category) => {
        const matchesSearch =
          search === '' ||
          category.name.toLowerCase().includes(search.toLowerCase()) ||
          category.id.toString().includes(search)
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'active' && category.status === CATEGORY_STATUS_ACTIVE) ||
          (statusFilter === 'inactive' && category.status !== CATEGORY_STATUS_ACTIVE)
        return matchesSearch && matchesStatus
      })
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === CATEGORY_STATUS_ACTIVE ? -1 : 1
        return a.name.localeCompare(b.name)
      })
  }, [categories, search, statusFilter])

  return {
    categories: filteredCategories,
    isLoading,
    isSaving,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    modalOpen,
    editingCategory,
    form,
    openCreate,
    openEdit,
    closeModal,
    updateForm,
    handleSave,
    handleToggleStatus,
    handleDelete,
  }
}
