import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { getToday } from '../dates'
import { PRIORITIES, PRIORITY_LABELS } from '../labels'
import { validateNewTask, type NewTask, type NewTaskErrors, type NewTaskForm } from '../newTask'
import type { User } from '../types'

interface TaskFormProps {
  users: User[]
  onSubmit: (newTask: NewTask) => void
  onCancel: () => void
}

const EMPTY_FORM: NewTaskForm = { title: '', assigneeId: '', priority: 'medium', dueDate: '' }

export function TaskForm({ users, onSubmit, onCancel }: TaskFormProps) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState<NewTaskErrors>({})
  const formRef = useRef<HTMLFormElement>(null)

  // Hatalı gönderimden sonra imleç düzeltilmesi gereken ilk alana gider.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    const newErrors = validateNewTask(form, getToday())
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({ ...form, title: form.title.trim(), assigneeId: Number(form.assigneeId) })
  }

  function errorProps(field: keyof NewTaskForm) {
    return errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` } : {}
  }

  function renderError(field: keyof NewTaskForm) {
    return (
      errors[field] && (
        <span id={`${field}-error`} className="field-error">
          {errors[field]}
        </span>
      )
    )
  }

  return (
    // noValidate: tarayıcının uyarıları yerine kendi açıklamalarımız gösterilir.
    <form
      ref={formRef}
      className="task-form"
      aria-labelledby="task-form-title"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 id="task-form-title">Yeni görev</h2>
      <p>Bütün alanlar zorunludur. Görev To Do sütununa eklenir.</p>

      <div className="form-fields">
        <div className="field field-wide">
          <label htmlFor="title">Başlık</label>
          <input
            id="title"
            autoFocus
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            {...errorProps('title')}
          />
          {renderError('title')}
        </div>

        <div className="field">
          <label htmlFor="assigneeId">Atanan kişi</label>
          <select
            id="assigneeId"
            value={form.assigneeId}
            onChange={(event) => setForm({ ...form, assigneeId: event.target.value })}
            {...errorProps('assigneeId')}
          >
            <option value="">Seç…</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          {renderError('assigneeId')}
        </div>

        <div className="field">
          <label htmlFor="priority">Öncelik</label>
          <select
            id="priority"
            value={form.priority}
            onChange={(event) =>
              setForm({ ...form, priority: event.target.value as NewTaskForm['priority'] })
            }
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="dueDate">Son tarih</label>
          <input
            id="dueDate"
            type="date"
            min={getToday()}
            value={form.dueDate}
            onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
            {...errorProps('dueDate')}
          />
          {renderError('dueDate')}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit">Görevi ekle</button>
        <button type="button" className="button-secondary" onClick={onCancel}>
          Vazgeç
        </button>
      </div>
    </form>
  )
}