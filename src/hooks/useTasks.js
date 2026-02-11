import { useEffect, useMemo, useState } from 'react'
import { loadTasks, saveTasks } from '../utils/taskStorage'

export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks())

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const sortedTasks = useMemo(
    () => [...tasks].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)),
    [tasks],
  )

  const createTask = (values) => {
    const now = new Date().toISOString()
    const newTask = {
      id: crypto.randomUUID(),
      title: values.title,
      description: values.description,
      status: values.status,
      priority: values.priority,
      dueDate: values.dueDate,
      createdAt: now,
      updatedAt: now,
    }

    setTasks((prev) => [newTask, ...prev])
    return newTask
  }

  const updateTask = (id, values) => {
    let updatedTask = null

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task

        updatedTask = {
          ...task,
          ...values,
          updatedAt: new Date().toISOString(),
        }

        return updatedTask
      }),
    )

    return updatedTask
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const getTaskById = (id) => tasks.find((task) => task.id === id)

  return {
    tasks: sortedTasks,
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
  }
}
