import type { Priority, Status } from './types'

// Sütunlar bu sırayla gösterilir.
export const STATUSES: Status[] = ['todo', 'in_progress', 'done']

export const STATUS_LABELS: Record<Status, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
}

export const PRIORITIES: Priority[] = ['high', 'medium', 'low']

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'Yüksek',
  medium: 'Orta',
  low: 'Düşük',
}