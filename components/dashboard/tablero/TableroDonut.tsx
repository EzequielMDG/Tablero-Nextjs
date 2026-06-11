'use client'
import { useMemo } from 'react'
import ApexChart from '../ui/ApexChart'
import { EntidadRow, SITUACIONES, COLORS, LABELS, Situacion } from './types'

interface Props {
  data: EntidadRow[]
}

export default function TableroDonut({ data }: Props) {
  const total  = data.length
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    SITUACIONES.forEach(s => (c[s] = 0))
    data.forEach(d => { c[d.situacion] = (c[d.situacion] ?? 0) + 1 })
    return c
  }, [data])

  const chartKey = SITUACIONES.map(s => counts[s]).join('-')

  const options = {
    series: SITUACIONES.map(s => counts[s]),
    chart: { type: 'donut', height: 200, fontFamily: 'inherit', animations: { duration: 500 } },
    labels: SITUACIONES.map(s => LABELS[s as Situacion]),
    colors: SITUACIONES.map(s => COLORS[s as Situacion]),
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: {
      pie: { donut: { size: '68%' } },
    },
    stroke: { width: 2, colors: ['transparent'] },
    tooltip: {
      y: {
        formatter: (val: number) => {
          const pct = total ? Math.round(val / total * 100) : 0
          return `${val} (${pct}%)`
        },
      },
    },
  }

  return (
    <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-5">
      <p className="text-sm font-semibold mb-0.5">Distribución general</p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">Proporción por estado administrativo</p>

      <div className="relative">
        <ApexChart key={chartKey} options={options} className="w-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-semibold tabular-nums">{total}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">entidades</span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {SITUACIONES.map(s => {
          const val = counts[s] ?? 0
          const pct = total ? Math.round(val / total * 100) : 0
          return (
            <div key={s} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: COLORS[s as Situacion] }}
                />
                {LABELS[s as Situacion]}
              </span>
              <span className="tabular-nums text-gray-400 dark:text-gray-500">
                {val} · {pct}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
