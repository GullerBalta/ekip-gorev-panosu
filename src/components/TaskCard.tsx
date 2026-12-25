import { formatDate, getToday } from '../dates'
import { PRIORITY_LABELS } from '../labels'
import { isOverdue } from '../taskRules'
import type { Task } from '../types'

interface TaskCardProps {
  task: Task
  assigneeName: string
  onToggleSubtask: (taskId: number, subtaskId: number) => void
}

export function TaskCard({ task, assigneeName, onToggleSubtask }: TaskCardProps) {
  const overdue = isOverdue(task, getToday())
  const doneCount = task.subtasks.filter((subtask) => subtask.isDone).length

  return (
    <li className={overdue ? 'card card-overdue' : 'card'}>
      <h3 className="card-title">{task.title}</h3>

      <p className="card-info">
        <span className={`badge badge-${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
        <span>{assigneeName}</span>
        <span>{task.dueDate ? formatDate(task.dueDate) : 'Son tarih yok'}</span>
        {overdue && <strong className="overdue-label">Gecikti</strong>}
      </p>

      {task.subtasks.length > 0 && (
        <details className="subtasks">
          <summary>
            Alt görevler {doneCount} / {task.subtasks.length}
          </summary>
          <ul>
            {task.subtasks.map((subtask) => (
              <li key={subtask.id}>
                <label>
                  {/* Bitmiş görevde kapalı: yoksa bitmemiş alt görevi olan bir Done görev oluşurdu. */}
                  <input
                    type="checkbox"
                    checked={subtask.isDone}
                    disabled={task.status === 'done'}
                    onChange={() => onToggleSubtask(task.id, subtask.id)}
                  />
                  {subtask.title}
                </label>
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  )
}