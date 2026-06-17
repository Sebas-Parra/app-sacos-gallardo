import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { colors, radius } from '../../../../shared/theme'
import type { CategoryFormProps } from '../../representations'

export function CategoryForm({ form, isEditing, isSaving, onChange, onSubmit, onCancel }: CategoryFormProps) {
  return (
    <View style={styles.container}>
      <View style={styles.handle} />
      <Text style={styles.title}>{isEditing ? 'Editar categoría' : 'Nueva categoría'}</Text>

      <Text style={styles.label}>Nombre *</Text>
      <TextInput
        style={styles.input}
        value={form.name}
        onChangeText={(value) => onChange('name', value)}
        placeholder="Ej. Sacos de polipropileno"
        placeholderTextColor={colors.neutral[400]}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.inputMultiline]}
        value={form.description}
        onChangeText={(value) => onChange('description', value)}
        placeholder="Opcional"
        placeholderTextColor={colors.neutral[400]}
        multiline
        numberOfLines={2}
      />

      <View style={styles.buttonRow}>
        <Pressable style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
        <Pressable
          style={[styles.saveButton, (!form.name.trim() || isSaving) && styles.buttonDisabled]}
          onPress={onSubmit}
          disabled={!form.name.trim() || isSaving}
        >
          <Text style={styles.saveText}>{isSaving ? 'Guardando...' : 'Guardar'}</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 36,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.neutral[300],
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.neutral[900],
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.neutral[600],
    marginBottom: 6,
    marginTop: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.neutral[900],
    backgroundColor: colors.white,
  },
  inputMultiline: {
    height: 72,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.neutral[300],
    backgroundColor: colors.white,
  },
  saveButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: radius.md,
    backgroundColor: colors.primary[900],
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  cancelText: {
    color: colors.neutral[700],
    fontWeight: '600',
    fontSize: 14,
  },
  saveText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
})
