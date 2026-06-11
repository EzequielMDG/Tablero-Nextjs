'use client'
import { useMemo, useState } from 'react'
import { EntidadRow, COLORS, LABELS, Situacion } from './types'

interface Props {
  data: EntidadRow[]
}

interface RowData {
  loc: string
  r: number
  i: number
  v: number
  t: number
  total: number
}

interface Tooltip {
  text: string
  x: number
  y: number
}

const ORDER: Array<[keyof Omit<RowData, 'loc' | 'total'>, Situacion]> = [
  ['r', 'REGULAR'],
  ['i', 'IRREGULAR'],
  ['t', 'EN TRAMITE'],
  ['v', 'INTERVENIDA'],
]

export default function TableroBarras({ data }: Props) {
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)

  const rows = useMemo<RowData[]>(() => {
    const pivot: Record<string, RowData> = {}
    data.forEach(d => {
      if (!pivot[d.localidad]) pivot[d.localidad] = { loc: d.localidad, r: 0, i: 0, v: 0, t: 0, total: 0 }
      const p = pivot[d.localidad]
      if (d.situacion === 'REGULAR')      p.r++
      else if (d.situacion === 'IRREGULAR')    p.i++
      else if (d.situacion === 'INTERVENIDA')  p.v++
      else if (d.situacion === 'EN TRAMITE')   p.t++
      p.total++
    })
    return Object.values(pivot).sort((a, b) => b.total - a.total || b.i - a.i)
  }, [data])

  const maxVal = rows[0]?.total ?? 1

  const multi = rows.filter(r => r.total > 1)
  const s_r   = rows.filter(r => r.total === 1 && r.r === 1)
  const s_i   = rows.filter(r => r.total === 1 && r.i === 1)
  const s_v   = rows.filter(r => r.total === 1 && r.v === 1)
  const s_t   = rows.filter(r => r.total === 1 && r.t === 1)

  const hasSingles = s_r.length || s_i.length || s_v.length || s_t.length

  if (!rows.length) {
    return (
      <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-5 flex items-center justify-center min-h-40">
        <p className="text-sm text-gray-400 dark:text-gray-500">No hay datos para los filtros seleccionados.</p>
      </div>
    )
  }

  function renderRow(d: RowData) {
    return (
      <div key={d.loc} className="flex items-center mb-1.5">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-right pr-2.5 shrink-0 w-44 truncate" title={d.loc}>
          {d.loc}
        </div>
        <div className="flex-1 h-5 flex rounded overflow-hidden">
          {ORDER.map(([k, sit]) => {
            const val = d[k]
            if (!val) return null
            const w = Math.round(val / maxVal * 100)
            return (
              <div
                key={sit}
                className="flex items-center justify-center text-[10px] font-medium text-white/90 cursor-default transition-opacity hover:opacity-80"
                style={{ background: COLORS[sit], width: `${w}%`, minWidth: val ? 18 : 0 }}
                onMouseEnter={e => setTooltip({
                  text: `${d.loc} · ${LABELS[sit]}: ${val}`,
                  x: e.clientX + 14,
                  y: e.clientY - 30,
                })}
                onMouseMove={e => setTooltip(t => t ? { ...t, x: e.clientX + 14, y: e.clientY - 30 } : null)}
                onMouseLeave={() => setTooltip(null)}
              >
                {val}
              </div>
            )
          })}
        </div>
        <div className="text-xs text-gray-400 dark:text-gray-500 pl-2 w-6 shrink-0 tabular-nums">
          {d.total}
        </div>
      </div>
    )
  }

  function renderSectionLabel(text: string, sub = false) {
    return (
      <div
        key={text}
        className={[
          'text-[10px] text-gray-400 dark:text-gray-600 ml-44 py-1',
          sub ? '' : 'border-t border-dashed border-gray-200 dark:border-gray-700 mt-1',
        ].join(' ')}
      >
        {text}
      </div>
    )
  }

  const sits = data.reduce((acc, d) => { acc.add(d.situacion); return acc }, new Set<Situacion>())
  const activeSits = (['REGULAR', 'IRREGULAR', 'EN TRAMITE', 'INTERVENIDA'] as Situacion[]).filter(s => sits.has(s))

  return (
    <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-5">
      <p className="text-sm font-semibold mb-0.5">Distribución por localidad</p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
        Ordenadas por cantidad total · pasá el mouse para ver el detalle
      </p>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4">
        {activeSits.map(s => (
          <span key={s} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: COLORS[s] }} />
            {LABELS[s]}
          </span>
        ))}
      </div>

      {/* Chart body */}
      <div className="overflow-y-auto max-h-[440px] pr-1">
        {multi.map(renderRow)}

        {hasSingles ? (
          <>
            {s_r.length > 0 && (
              <>
                {renderSectionLabel('Localidades con 1 entidad — Regulares')}
                {s_r.map(renderRow)}
              </>
            )}
            {s_i.length > 0 && (
              <>
                {renderSectionLabel(s_r.length ? 'Irregulares' : 'Localidades con 1 entidad — Irregulares', !!s_r.length)}
                {s_i.map(renderRow)}
              </>
            )}
            {s_v.length > 0 && (
              <>
                {renderSectionLabel((s_r.length || s_i.length) ? 'Intervenidas' : 'Localidades con 1 entidad — Intervenidas', true)}
                {s_v.map(renderRow)}
              </>
            )}
            {s_t.length > 0 && (
              <>
                {renderSectionLabel('En trámite', true)}
                {s_t.map(renderRow)}
              </>
            )}
          </>
        ) : null}
      </div>

      {/* Tooltip portal-free (fixed) */}
      {tooltip && (
        <div
          className="fixed z-50 bg-gray-900 text-white text-xs px-2.5 py-1.5 rounded-md pointer-events-none whitespace-nowrap shadow-lg"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  )
}
