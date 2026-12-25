export type Status = 'todo' | 'in_progress' | 'done'

export type Priority = 'low' | 'medium' | 'high'

export interface User {
  id: number
  name: string
  role: string
}

export interface SubTask {
  id: number
  title: string
  isDone: boolean
}

export interface Task {
  id: number
  title: string
  // Verideki bazı görevler kimseye atanmamış, bazılarının son tarihi yok.
  assigneeId: number | null
  dueDate: string | null // YYYY-AA-GG
  priority: Priority
  status: Status
  subtasks: SubTask[]
}

// Taşınan görevin sunucuya kaydı: sürüyor veya başarısız oldu.
export type SaveState = 'saving' | 'failed'

export interface BoardData {
  users: User[]
  tasks: Task[]
}