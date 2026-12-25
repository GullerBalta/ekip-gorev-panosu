import { describe, expect, it } from 'vitest'
import { compareByDueDate, getMoveBlockReason, getNextStatus, isOverdue } from './taskRules'
import type { Task } from './types'

function createTask(values: Partial<Task> = {}): Task {
  return {
    id: 1,
    title: 'Test görevi',
    assigneeId: 1,
    dueDate: '2026-12-25',
    priority: 'medium',
    status: 'todo',
    subtasks: [],
    ...values,
  }
}

const doneSubtask = { id: 1, title: 'Biten', isDone: true }
const openSubtask = { id: 2, title: 'Bitmeyen', isDone: false }

describe('durum sırası', () => {
  it('birer adım ilerler ve Done durumundan sonrası yoktur', () => {
    expect(getNextStatus('todo')).toBe('in_progress')
    expect(getNextStatus('in_progress')).toBe('done')
    expect(getNextStatus('done')).toBeNull()
  })
})

describe('taşıma engeli', () => {
  it('bitmemiş alt görevi olan görev Done yapılamaz ve kaç tane kaldığı söylenir', () => {
    const task = createTask({ status: 'in_progress', subtasks: [doneSubtask, openSubtask] })
    expect(getMoveBlockReason(task)).toBe('1 alt görev tamamlanmadı')
  })

  it('alt görevleri biten veya hiç alt görevi olmayan görev Done yapılabilir', () => {
    expect(getMoveBlockReason(createTask({ status: 'in_progress', subtasks: [doneSubtask] }))).toBeNull()
    expect(getMoveBlockReason(createTask({ status: 'in_progress' }))).toBeNull()
  })

  it('bitmemiş alt görev, görevin başlatılmasını engellemez', () => {
    expect(getMoveBlockReason(createTask({ status: 'todo', subtasks: [openSubtask] }))).toBeNull()
  })
})

describe('gecikme', () => {
  it('yalnızca son tarihi geçmiş ve bitmemiş görev gecikmiştir', () => {
    expect(isOverdue(createTask({ dueDate: '2026-12-24' }), '2026-12-25')).toBe(true)
    expect(isOverdue(createTask({ dueDate: '2026-12-25' }), '2026-12-25')).toBe(false)
    expect(isOverdue(createTask({ dueDate: '2026-12-24', status: 'done' }), '2026-12-25')).toBe(false)
    expect(isOverdue(createTask({ dueDate: null }), '2026-12-25')).toBe(false)
  })
})

describe('sıralama', () => {
  it('yakın tarih üstte, tarihsiz görev en alttadır', () => {
    const tasks = [
      createTask({ id: 1, dueDate: null }),
      createTask({ id: 2, dueDate: '2027-01-10' }),
      createTask({ id: 3, dueDate: '2026-12-01' }),
    ]
    expect(tasks.sort(compareByDueDate).map((task) => task.id)).toEqual([3, 2, 1])
  })
})