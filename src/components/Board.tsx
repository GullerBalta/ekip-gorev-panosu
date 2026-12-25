import { useEffect, useRef, useState } from 'react'
import { EMPTY_FILTERS, filterTasks } from '../filters'
import { STATUSES, STATUS_LABELS } from '../labels'
import type { NewTask } from '../newTask'
import { compareByDueDate, getMoveBlockReason, getNextStatus } from '../taskRules'
import type { Status, Task, User } from '../types'
import { FilterBar } from './FilterBar'
import { TaskCard } from './TaskCard'
import { TaskForm } from './TaskForm'

const NOTICE_DURATION_MS = 5000

interface BoardProps {
  tasks: Task[]
  users: User[]
  onToggleSubtask: (taskId: number, subtaskId: number) => void
  onChangeStatus: (taskId: number, status: Status) => void
  onAddTask: (newTask: NewTask) => void
}

export function Board({ tasks, users, onToggleSubtask, onChangeStatus, onAddTask }: BoardProps) {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const newTaskButtonRef = useRef<HTMLButtonElement>(null)

  const visibleTasks = filterTasks(tasks, filters).sort(compareByDueDate)

  useEffect(() => {
    if (notice === '') return
    const timer = setTimeout(() => setNotice(''), NOTICE_DURATION_MS)
    return () => clearTimeout(timer)
  }, [notice])

  function getAssigneeName(assigneeId: number | null) {
    return users.find((user) => user.id === assigneeId)?.name ?? 'Atanmamış'
  }

  function handleMove(task: Task) {
    const nextStatus = getNextStatus(task.status)
    if (nextStatus === null) return

    const blockReason = getMoveBlockReason(task)
    if (blockReason) {
      setNotice(`“${task.title}” taşınamadı: ${blockReason}.`)
      return
    }

    onChangeStatus(task.id, nextStatus)
    setNotice(`“${task.title}” ${STATUS_LABELS[nextStatus]} sütununa taşındı.`)
  }

  function closeForm() {
    setIsFormOpen(false)
    newTaskButtonRef.current?.focus()
  }

  function handleAddTask(newTask: NewTask) {
    onAddTask(newTask)
    // Açık bir filtre yeni görevi gizleyebilir.
    setFilters(EMPTY_FILTERS)
    setNotice(`“${newTask.title}” To Do sütununa eklendi.`)
    closeForm()
  }

  return (
    <>
      <button
        ref={newTaskButtonRef}
        type="button"
        className="new-task-button"
        aria-expanded={isFormOpen}
        onClick={() => setIsFormOpen(true)}
      >
        + Yeni görev
      </button>

      {isFormOpen && <TaskForm users={users} onSubmit={handleAddTask} onCancel={closeForm} />}

      <FilterBar filters={filters} users={users} onChange={setFilters} />

      {visibleTasks.length === 0 ? (
        <div className="message" role="status">
          <p>Aramana uyan görev bulunamadı.</p>
          <button type="button" onClick={() => setFilters(EMPTY_FILTERS)}>
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <div className="columns">
          {STATUSES.map((status) => {
            const columnTasks = visibleTasks.filter((task) => task.status === status)

            return (
              <section key={status} className="column" aria-labelledby={`column-${status}`}>
                <h2 id={`column-${status}`}>
                  {STATUS_LABELS[status]} ({columnTasks.length})
                </h2>
                {columnTasks.length === 0 && <p className="column-empty">Bu sütunda görev yok.</p>}
                <ul className="cards">
                  {columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      assigneeName={getAssigneeName(task.assigneeId)}
                      onToggleSubtask={onToggleSubtask}
                      onMove={handleMove}
                    />
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      )}

      {/* Ekran okuyucu değişikliği duyurabilsin diye kutu her zaman sayfada durur. */}
      <div className="notice" role="status">
        {notice}
      </div>
    </>
  )
}