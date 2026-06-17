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
  link: {
    color: colors.primary[700],
    fontWeight: '600',
    fontSize: 13,
  },
  inputRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.white,
    color: colors.neutral[900],
    fontSize: 14,
  },
  addButton: {
    backgroundColor: colors.primary[900],
    borderRadius: radius.md,
    paddingHorizontal: 16,
    justifyContent: 'center',
    ...shadow.sm,
  },
  addButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 40,
    color: colors.neutral[500],
  },
})
