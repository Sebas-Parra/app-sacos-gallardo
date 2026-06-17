import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, radius, shadow } from '../../../../shared/theme'
import { CATEGORY_STATUS_ACTIVE } from '../../types'
import type { CategoryRowProps } from '../../representations'

export function CategoryRow({ category, onEdit, onToggleStatus, onDelete }: CategoryRowProps) {
  const isActive = category.status === CATEGORY_STATUS_ACTIVE

  return (
    <View style={styles.card}>
      <Pressable style={styles.info} onPress={() => onEdit(category)}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{category.name}</Text>
          <View style={[styles.badge, isActive ? styles.badgeActive : styles.badgeInactive]}>
            <Text style={[styles.badgeText, isActive ? styles.badgeTextActive : styles.badgeTextInactive]}>
              {isActive ? 'Activa' : 'Inactiva'}
            </Text>
          </View>
        </View>
        {category.description ? (
          <Text style={styles.description}>{category.description}</Text>
        ) : null}
      </Pressable>
      <View style={styles.divider} />
      <View style={styles.actions}>
        <Pressable style={styles.actionButton} onPress={() => onEdit(category)}>
          <Text style={styles.actionText}>Editar</Text>
        </Pressable>
        <Pressable style={styles.actionButton} onPress={() => onToggleStatus(category)}>
          <Text style={styles.actionText}>{isActive ? 'Desactivar' : 'Activar'}</Text>
        </Pressable>
        <Pressable style={styles.actionButton} onPress={() => onDelete(category)}>
          <Text style={[styles.actionText, styles.deleteText]}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    ...shadow.sm,
    overflow: 'hidden',
  },
  info: {
    padding: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.neutral[900],
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgeActive: {
    backgroundColor: colors.success[100],
  },
  badgeInactive: {
    backgroundColor: colors.neutral[100],
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  badgeTextActive: {
    color: colors.success[700],
  },
  badgeTextInactive: {
    color: colors.neutral[500],
  },
  description: {
    fontSize: 13,
    color: colors.neutral[500],
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral[100],
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 12,
  },
  actionButton: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    backgroundColor: colors.neutral[50],
  },
  actionText: {
    color: colors.neutral[700],
    fontSize: 12,
    fontWeight: '600',
  },
  deleteText: {
    color: colors.danger[600],
  },
})
