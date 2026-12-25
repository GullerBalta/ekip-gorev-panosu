import { describe, expect, it } from 'vitest'
import { EMPTY_FILTERS, filterTasks } from './filters'
import type { Task } from './types'

const base = { dueDate: null, status: 'todo' as const, subtasks: [] }

const tasks: Task[] = [
  { ...base, id: 1, title: 'Bildirim listesi', assigneeId: 1, priority: 'high' },
  { ...base, id: 2, title: 'IŞIK ayarı', assigneeId: 1, priority: 'low' },
  { ...base, id: 3, title: 'Bildirim sesi', assigneeId: null, priority: 'high' },
]

function search(filters: Partial<typeof EMPTY_FILTERS>) {
  return filterTasks(tasks, { ...EMPTY_FILTERS, ...filters }).map((task) => task.id)
}

describe('filterTasks', () => {
  it('Türkçe büyük ve küçük harfleri eşleştirir', () => {
    expect(search({ search: 'BİLDİRİM' })).toEqual([1, 3])
    expect(search({ search: 'ışık' })).toEqual([2])
  })

  it('arama, kişi ve öncelik birlikte çalışır', () => {
    expect(search({ search: 'bildirim', assignee: 1, priority: 'high' })).toEqual([1])
  })

  it('atanmamış görevleri bulur', () => {
    expect(search({ assignee: 'none' })).toEqual([3])
  })
})