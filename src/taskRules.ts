import type { Status, Task } from './types'

// Durum birer adım ilerler, geri dönmez.
const NEXT_STATUS = {
  todo: 'in_progress',
  in_progress: 'done',
  done: null,
} as const

export function getNextStatus(status: Status) {
  return NEXT_STATUS[status]
}

// Görev bir sonraki sütuna taşınamıyorsa nedenini, taşınabiliyorsa null döner.
export function getMoveBlockReason(task: Task): string | null {
  const remaining = task.subtasks.filter((subtask) => !subtask.isDone).length

  return getNextStatus(task.status) === 'done' && remaining > 0
    ? `${remaining} alt görev tamamlanmadı`
    : null
}

// Son günü bugün olan görev henüz gecikmiş sayılmaz.
export function isOverdue(task: Task, today: string): boolean {
  return task.status !== 'done' && task.dueDate !== null && task.dueDate < today
}

// Son tarihi en yakın görev üstte, tarihi olmayanlar en altta.
export function compareByDueDate(a: Task, b: Task): number {
  if (a.dueDate === b.dueDate) return a.id - b.id
  if (a.dueDate === null) return 1
  if (b.dueDate === null) return -1
  return a.dueDate < b.dueDate ? -1 : 1
}