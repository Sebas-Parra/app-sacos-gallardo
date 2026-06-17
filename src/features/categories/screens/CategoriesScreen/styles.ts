import { StyleSheet } from 'react-native'
import { colors, radius, shadow } from '../../../../shared/theme'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.neutral[900],
  },
  addButton: {
    backgroundColor: colors.primary[900],
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 9,
    ...shadow.sm,
  },
  addButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 13,
  },
  searchInput: {
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: colors.white,
    fontSize: 14,
    color: colors.neutral[900],
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 14,
    gap: 8,
  },
  filterChip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.neutral[300],
  },
  filterChipActive: {
    backgroundColor: colors.primary[900],
    borderColor: colors.primary[900],
  },
  filterChipText: {
    color: colors.neutral[600],
    fontSize: 13,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: colors.white,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 40,
    color: colors.neutral[500],
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: colors.neutral[500],
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
})
