import type { Task } from './types'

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