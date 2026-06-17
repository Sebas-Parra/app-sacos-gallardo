import type { Task } from '../types'

let tasks: Task[] = [
  { id: 1, title: 'Estudiar Expo bare workflow', done: true },
  { id: 2, title: 'Armar arquitectura de features', done: false },
  { id: 3, title: 'Probar app en el emulador', done: false },
]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const tasksService = {
  async getTasks(): Promise<Task[]> {
    await delay(300)
    return tasks
  },

  async toggleTask(id: number): Promise<Task[]> {
    await delay(150)
    tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    return tasks
  },

  async addTask(title: string): Promise<Task[]> {
    await delay(150)
    const nextId = tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 1
    tasks = [...tasks, { id: nextId, title, done: false }]
    return tasks
  },
}
