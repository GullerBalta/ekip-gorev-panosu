import { formatDate, getToday } from '../dates'
import { MOVE_LABELS, PRIORITY_LABELS } from '../labels'
import { getMoveBlockReason, getNextStatus, isOverdue } from '../taskRules'
import type { SaveState, Task } from '../types'

interface TaskCardProps {
  task: Task
  assigneeName: string
  saveState?: SaveState
  onToggleSubtask: (taskId: number, subtaskId: number) => void
  onMove: (task: Task) => void
}

// Taşıma düğmesinin yanında yazan açıklama.
function getMoveMessage(blockReason: string | null, saveState?: SaveState) {
  if (saveState === 'saving') return 'Kaydediliyor…'
  if (blockReason) return blockReason
  if (saveState === 'failed') return 'Kaydedilemedi, görev geri alındı'
  return null
}

export function TaskCard({
  task,
  assigneeName,
  saveState,
  onToggleSubtask,
  onMove,
}: TaskCardProps) {
  const overdue = isOverdue(task, getToday())
  const doneCount = task.subtasks.filter((subtask) => subtask.isDone).length
  const nextStatus = getNextStatus(task.status)
  const blockReason = getMoveBlockReason(task)
  const moveMessage = getMoveMessage(blockReason, saveState)
  const moveMessageId = `move-message-${task.id}`
  const canRetry = saveState === 'failed' && blockReason === null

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

      {(nextStatus || moveMessage) && (
        <div className="card-move">
          {/* disabled yerine aria-disabled: klavyeyle düğmeye gelen kişi nedenini öğrenebilsin. */}
          {nextStatus && (
            <button
              type="button"
              className="move-button"
              aria-label={`${canRetry ? 'Tekrar dene' : MOVE_LABELS[nextStatus]}: ${task.title}`}
              aria-disabled={blockReason !== null || saveState === 'saving'}
              aria-describedby={moveMessage ? moveMessageId : undefined}
              onClick={() => onMove(task)}
            >
              {canRetry ? 'Tekrar dene' : MOVE_LABELS[nextStatus]}
            </button>
          )}
          {moveMessage && (
            <span id={moveMessageId} className={canRetry ? 'save-error' : undefined}>
              {moveMessage}
            </span>
          )}
        </div>
      )}
    </li>
  )
}