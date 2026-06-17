import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, radius, shadow } from '../../../../shared/theme'
import type { TaskItemProps } from '../../representations'

export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <Pressable style={styles.container} onPress={() => onToggle(task.id)}>
      <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
        {task.done && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={[styles.title, task.done && styles.titleDone]}>{task.title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    ...shadow.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: colors.primary[700],
    borderColor: colors.primary[700],
  },
  checkmark: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    fontSize: 15,
    color: colors.neutral[800],
    flex: 1,
  },
  titleDone: {
    color: colors.neutral[400],
    textDecorationLine: 'line-through',
  },
})
