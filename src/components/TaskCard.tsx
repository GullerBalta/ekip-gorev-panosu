import { formatDate, getToday } from '../dates'
import { MOVE_LABELS, PRIORITY_LABELS } from '../labels'
import { getMoveBlockReason, getNextStatus, isOverdue } from '../taskRules'
import type { Task } from '../types'

interface TaskCardProps {
  task: Task
  assigneeName: string
  onToggleSubtask: (taskId: number, subtaskId: number) => void
  onMove: (task: Task) => void
}

export function TaskCard({ task, assigneeName, onToggleSubtask, onMove }: TaskCardProps) {
  const overdue = isOverdue(task, getToday())
  const doneCount = task.subtasks.filter((subtask) => subtask.isDone).length
  const nextStatus = getNextStatus(task.status)
  const blockReason = getMoveBlockReason(task)
  const reasonId = `block-reason-${task.id}`

  return (
    <li id={`task-${task.id}`} tabIndex={-1} className={overdue ? 'card card-overdue' : 'card'}>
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

      {nextStatus && (
        <div className="card-move">
          {/* disabled yerine aria-disabled: klavyeyle düğmeye gelen kişi nedenini öğrenebilsin. */}
          <button
            type="button"
            className="move-button"
            aria-label={`${MOVE_LABELS[nextStatus]}: ${task.title}`}
            aria-disabled={blockReason !== null}
            aria-describedby={blockReason ? reasonId : undefined}
            onClick={() => onMove(task)}
          >
            {MOVE_LABELS[nextStatus]}
          </button>
          {blockReason && <span id={reasonId}>{blockReason}</span>}
        </div>
      )}
    </li>
  )
}