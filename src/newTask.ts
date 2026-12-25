import type { Priority } from './types'

export interface NewTask {
  title: string
  assigneeId: number
  priority: Priority
  dueDate: string
}

// Formdaki değerler: seçilmemiş alanlar boş metindir.
export interface NewTaskForm {
  title: string
  assigneeId: string
  priority: Priority
  dueDate: string
}

export type NewTaskErrors = Partial<Record<keyof NewTaskForm, string>>

const MAX_TITLE_LENGTH = 100

export function validateNewTask(form: NewTaskForm, today: string): NewTaskErrors {
  const errors: NewTaskErrors = {}
  const title = form.title.trim()

  if (title === '') errors.title = 'Başlık yaz.'
  else if (title.length > MAX_TITLE_LENGTH)
    errors.title = `Başlığı kısalt, en fazla ${MAX_TITLE_LENGTH} karakter olabilir.`

  if (form.assigneeId === '') errors.assigneeId = 'Atanan kişiyi seç.'

  if (form.dueDate === '') errors.dueDate = 'Son tarihi seç.'
  else if (form.dueDate < today) errors.dueDate = 'Bugün veya daha sonraki bir tarih seç.'

  return errors
}