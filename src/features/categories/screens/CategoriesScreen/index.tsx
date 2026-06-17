import { FlatList, Modal, Pressable, Text, TextInput, View } from 'react-native'
import { useCategories } from '../../hooks/useCategories'
import { CategoryRow } from '../../components/CategoryRow'
import { CategoryForm } from '../../components/CategoryForm'
import { styles } from './styles'

const FILTERS: { key: 'all' | 'active' | 'inactive'; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'active', label: 'Activas' },
  { key: 'inactive', label: 'Inactivas' },
]

export function CategoriesScreen() {
  const {
    categories,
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
  } = useCategories()

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Categorías</Text>
        <Pressable style={styles.addButton} onPress={openCreate}>
          <Text style={styles.addButtonText}>Agregar</Text>
        </Pressable>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nombre o ID"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterRow}>
        {FILTERS.map((filter) => (
          <Pressable
            key={filter.key}
            style={[styles.filterChip, statusFilter === filter.key && styles.filterChipActive]}
            onPress={() => setStatusFilter(filter.key)}
          >
            <Text style={[styles.filterChipText, statusFilter === filter.key && styles.filterChipTextActive]}>
              {filter.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {isLoading ? (
        <Text style={styles.loadingText}>Cargando categorías...</Text>
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(category) => String(category.id)}
          renderItem={({ item }) => (
            <CategoryRow
              category={item}
              onEdit={openEdit}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No hay categorías que coincidan</Text>}
        />
      )}

      <Modal visible={modalOpen} animationType="slide" transparent onRequestClose={closeModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <CategoryForm
              form={form}
              isEditing={!!editingCategory}
              isSaving={isSaving}
              onChange={updateForm}
              onSubmit={handleSave}
              onCancel={closeModal}
            />
          </View>
        </View>
      </Modal>
    </View>
  )
}
