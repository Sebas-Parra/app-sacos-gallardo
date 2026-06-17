import type { Task } from '../types'

export type TaskItemProps = {
  task: Task
  onToggle: (id: number) => void
}

export type TasksScreenProps = {
  tasks: Task[]
  loading: boolean
  onToggleTask: (id: number) => void
  onAddTask: (title: string) => void
}
