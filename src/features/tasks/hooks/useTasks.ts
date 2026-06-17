import { useCallback, useEffect, useState } from 'react'
import type { Task } from '../types'
import { tasksService } from '../services/tasksService'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    tasksService.getTasks().then((result) => {
      setTasks(result)
      setLoading(false)
    })
  }, [])

  const onToggleTask = useCallback(async (id: number) => {
    const updated = await tasksService.toggleTask(id)
    setTasks(updated)
  }, [])

  const onAddTask = useCallback(async (title: string) => {
    if (!title.trim()) return
    const updated = await tasksService.addTask(title.trim())
    setTasks(updated)
  }, [])

  return { tasks, loading, onToggleTask, onAddTask }
}
