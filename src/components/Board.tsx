import { useState } from 'react'
import { EMPTY_FILTERS, filterTasks } from '../filters'
import { STATUSES, STATUS_LABELS } from '../labels'
import { compareByDueDate } from '../taskRules'
import type { Task, User } from '../types'
import { FilterBar } from './FilterBar'
import { TaskCard } from './TaskCard'

interface BoardProps {
  tasks: Task[]
  users: User[]
  onToggleSubtask: (taskId: number, subtaskId: number) => void
}

export function Board({ tasks, users, onToggleSubtask }: BoardProps) {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const visibleTasks = filterTasks(tasks, filters).sort(compareByDueDate)

  function getAssigneeName(assigneeId: number | null) {
    return users.find((user) => user.id === assigneeId)?.name ?? 'Atanmamış'
  }

  return (
    <>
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
                    />
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      )}
    </>
  )
}