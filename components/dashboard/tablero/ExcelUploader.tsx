'use client'
import { useRef, useState } from 'react'
import { EntidadRow, normalize, isSituacion } from './types'

interface Props {
  onData: (rows: EntidadRow[], fileName: string) => void
}

export default function ExcelUploader({ onData }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleFile(file: File | null | undefined) {
    if (!file) return
    setError(null)
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const { read, utils } = await import('xlsx')
        const wb = read(e.target!.result, { type: 'array' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const json: Record<string, unknown>[] = utils.sheet_to_json(ws, { defval: '' })
        if (!json.length) { setError('El archivo está vacío.'); return }

        const keys = Object.keys(json[0])
        const findCol = (name: string) =>
          keys.find(k => normalize(k) === name) ??
          keys.find(k => normalize(k).includes(name))

        const colL = findCol('LOCALIDAD')
        const colS = findCol('SITUACION')
        const colE = findCol('ENTIDAD')
        if (!colL || !colS) {
          setError('No se encontraron las columnas LOCALIDAD y SITUACION.')
          return
        }

        const rows: EntidadRow[] = json
          .map(r => ({
            entidad:   colE ? String(r[colE] ?? '').trim() : '',
            localidad: String(r[colL!] ?? '').trim(),
            situacion: normalize(String(r[colS!] ?? '')),
          }))
          .filter(r => r.localidad && isSituacion(r.situacion))
          .map(r => ({ ...r, situacion: r.situacion as EntidadRow['situacion'] }))

        onData(rows, file.name)
      } catch {
        setError('Error al leer el archivo. Asegurate de que sea un Excel válido.')
      }
    }
    reader.readAsArrayBuffer(file)
  }

  return (
    <div
      className={[
        'border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors',
        dragging
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20'
          : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50',
      ].join(' ')}
      onClick={() => inputRef.current?.click()}
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }}
    >
      <div className="text-4xl mb-3">📊</div>
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">
        Subí tu archivo Excel para comenzar
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
        El archivo debe tener las columnas{' '}
        <span className="font-semibold text-gray-700 dark:text-gray-300">ENTIDAD</span>,{' '}
        <span className="font-semibold text-gray-700 dark:text-gray-300">LOCALIDAD</span> y{' '}
        <span className="font-semibold text-gray-700 dark:text-gray-300">SITUACION</span>
        <br />
        Formatos aceptados:{' '}
        <span className="font-semibold text-gray-700 dark:text-gray-300">.xlsx · .xls</span>
      </p>
      <button
        type="button"
        className="btn btn-primary btn-sm mt-4"
        onClick={e => { e.stopPropagation(); inputRef.current?.click() }}
      >
        Seleccionar archivo
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={e => { handleFile(e.target.files?.[0]); e.target.value = '' }}
      />
      {error && (
        <p className="mt-3 text-xs text-danger-600 dark:text-danger-400">{error}</p>
      )}
    </div>
  )
}
