import { useEffect, useState } from 'react'
import { loadBoard } from '../services/boardService'
import type { Task, User } from '../types'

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

  return { loadStatus, users, tasks, retry }
}