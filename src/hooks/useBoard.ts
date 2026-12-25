import { useEffect, useState } from 'react'
import { loadBoard } from '../services/boardService'
import type { NewTask } from '../newTask'
import type { Status, Task, User } from '../types'

type LoadStatus = 'loading' | 'error' | 'ready'

export function useBoard() {
  const [loadStatus, setLoadStatus] = useState<LoadStatus>('loading')
  const [users, setUsers] = useState<User[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    // Bileşen kapandıysa veya yeni bir deneme başladıysa eski cevap dikkate alınmaz.
    let ignore = false

    loadBoard()
      .then((data) => {
        if (ignore) return
        setUsers(data.users)
        setTasks(data.tasks)
        setLoadStatus('ready')
      })
      .catch(() => {
        if (!ignore) setLoadStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  function retry() {
    setLoadStatus('loading')
    setAttempt(attempt + 1)
  }

  function toggleSubtask(taskId: number, subtaskId: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map((subtask) =>
                subtask.id === subtaskId ? { ...subtask, isDone: !subtask.isDone } : subtask,
              ),
            }
          : task,
      ),
    )
  }

  function changeStatus(taskId: number, status: Status) {
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, status } : task)))
  }

  function addTask(newTask: NewTask) {
    setTasks((current) => {
      const id = Math.max(0, ...current.map((task) => task.id)) + 1
      return [...current, { ...newTask, id, status: 'todo', subtasks: [] }]
    })
  }

  return { loadStatus, users, tasks, retry, toggleSubtask, changeStatus, addTask }
}