import type { Filters } from '../filters'
import { PRIORITIES, PRIORITY_LABELS } from '../labels'
import type { User } from '../types'

interface FilterBarProps {
  filters: Filters
  users: User[]
  onChange: (filters: Filters) => void
}

export function FilterBar({ filters, users, onChange }: FilterBarProps) {
  function changeAssignee(value: string) {
    const assignee = value === 'all' || value === 'none' ? value : Number(value)
    onChange({ ...filters, assignee })
  }

  return (
    <div className="filters" role="search">
      <label className="field">
        Başlıkta ara
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </label>

      <label className="field">
        Atanan kişi
        <select value={filters.assignee} onChange={(event) => changeAssignee(event.target.value)}>
          <option value="all">Herkes</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
          <option value="none">Atanmamış</option>
        </select>
      </label>

      <label className="field">
        Öncelik
        <select
          value={filters.priority}
          onChange={(event) =>
            onChange({ ...filters, priority: event.target.value as Filters['priority'] })
          }
        >
          <option value="all">Hepsi</option>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {PRIORITY_LABELS[priority]}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}