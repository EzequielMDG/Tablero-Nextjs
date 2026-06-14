'use client'
import { useMemo, useState } from 'react'
import { EntidadRow, Situacion } from './types'
import ExcelUploader from './ExcelUploader'
import TableroFilters from './TableroFilters'
import TableroKpis from './TableroKpis'
import TableroDonut from './TableroDonut'
import TableroBarras from './TableroBarras'

export default function TableroRegistral() {
  const [allData, setAllData]     = useState<EntidadRow[]>([])
  { /*const [fileName, setFileName]   = useState('') */}
  const [filterLoc, setFilterLoc] = useState('')
  const [filterSit, setFilterSit] = useState('')

  const localidades = useMemo(
    () => [...new Set(allData.map(d => d.localidad))].sort(),
    [allData],
  )

  const filtered = useMemo(
    () => allData.filter(d =>
      (!filterLoc || d.localidad === filterLoc) &&
      (!filterSit || d.situacion === (filterSit as Situacion)),
    ),
    [allData, filterLoc, filterSit],
  )

  function handleData(rows: EntidadRow[], name: string) {
    setAllData(rows)
    { /*setFileName(name) */}
    setFilterLoc('')
    setFilterSit('')
  }

  function handleReset() {
    setFilterLoc('')
    setFilterSit('')
  }

  function handleChangeFile() {
    setAllData([])
    { /*setFileName('') */}
    setFilterLoc('')
    setFilterSit('')
  }

  if (!allData.length) {
    return (
      <div className="max-w-xl mx-auto mt-10">
        <ExcelUploader onData={handleData} />
      </div>
    )
  }

  const locCount = new Set(filtered.map(d => d.localidad)).size

  return (
    <div>
      {/* File pill 
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-900 text-primary-700 dark:text-primary-400">
          {filtered.length} entidades · {fileName}
        </span>
      </div>*/}

      <TableroFilters
        localidades={localidades}
        filterLoc={filterLoc}
        filterSit={filterSit}
        onLocChange={setFilterLoc}
        onSitChange={setFilterSit}
        onReset={handleReset}
        onChangeFile={handleChangeFile}
      />

      <TableroKpis data={filtered} />

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4">
        <TableroDonut data={filtered} />
        <TableroBarras data={filtered} />
      </div>

      {/* Footer de la página */}
      <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-4 pb-2">
        {filtered.length} entidades · {locCount} localidades · Informe ANITA 2026 · Dirección de Personas Jurídicas · Provincia de Corrientes
      </p>
    </div>
  )
}
