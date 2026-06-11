'use client'
import { LABELS, Situacion } from './types'

interface Props {
  localidades: string[]
  filterLoc: string
  filterSit: string
  onLocChange: (v: string) => void
  onSitChange: (v: string) => void
  onReset: () => void
  onChangeFile: () => void
}

export default function TableroFilters({
  localidades, filterLoc, filterSit,
  onLocChange, onSitChange, onReset, onChangeFile,
}: Props) {
  const sits: Situacion[] = ['REGULAR', 'IRREGULAR', 'INTERVENIDA', 'EN TRAMITE']

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
        Filtrar por:
      </span>

      <select
        className="form-input py-1.5 px-3 text-xs rounded-lg"
        value={filterLoc}
        onChange={e => onLocChange(e.target.value)}
      >
        <option value="">Todas las localidades</option>
        {localidades.map(l => <option key={l}>{l}</option>)}
      </select>

      <select
        className="form-input py-1.5 px-3 text-xs rounded-lg"
        value={filterSit}
        onChange={e => onSitChange(e.target.value)}
      >
        <option value="">Todas las situaciones</option>
        {sits.map(s => (
          <option key={s} value={s}>{LABELS[s]}</option>
        ))}
      </select>

      <button
        type="button"
        className="btn btn-sm btn-outline-secondary"
        onClick={onReset}
      >
        ✕ Limpiar filtros
      </button>

      <button
        type="button"
        className="btn btn-sm btn-outline-primary ms-auto"
        onClick={onChangeFile}
      >
        ↑ Cambiar archivo
      </button>
    </div>
  )
}
