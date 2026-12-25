import type { Priority, Task } from './types'

export interface Filters {
  search: string
  assignee: 'all' | 'none' | number // none: atanmamış görevler
  priority: 'all' | Priority
}

export const EMPTY_FILTERS: Filters = { search: '', assignee: 'all', priority: 'all' }

export function filterTasks(tasks: Task[], filters: Filters): Task[] {
  // Türkçe küçük harfe çevrilir, yoksa "İ" ve "I" harfleri eşleşmez.
  const search = filters.search.trim().toLocaleLowerCase('tr')
  const assigneeId = filters.assignee === 'none' ? null : filters.assignee

  return tasks.filter(
    (task) =>
      task.title.toLocaleLowerCase('tr').includes(search) &&
      (assigneeId === 'all' || task.assigneeId === assigneeId) &&
      (filters.priority === 'all' || task.priority === filters.priority),
  )
}