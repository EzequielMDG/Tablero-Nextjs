import { EntidadRow } from './types'

interface Props {
  data: EntidadRow[]
}

export default function TableroKpis({ data }: Props) {
  const total = data.length
  const locs  = new Set(data.map(d => d.localidad)).size
  const irr   = data.filter(d => d.situacion === 'IRREGULAR').length
  const reg   = data.filter(d => d.situacion === 'REGULAR').length
  const inv   = data.filter(d => d.situacion === 'INTERVENIDA').length
  const tra   = data.filter(d => d.situacion === 'EN TRAMITE').length
  const pctIrr = total ? Math.round(irr / total * 100) : 0
  const pctReg = total ? Math.round(reg / total * 100) : 0

  const base = 'shadow-card border rounded-lg p-4'
  const normal = `${base} border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900`
  const danger = `${base} border-danger-200 dark:border-danger-900 bg-danger-50 dark:bg-danger-950/30`

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
      <div className={normal}>
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-1">
          Total relevadas
        </p>
        <p className="text-2xl font-semibold tabular-nums">{total}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">entidades</p>
      </div>

      <div className={normal}>
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-1">
          Localidades
        </p>
        <p className="text-2xl font-semibold tabular-nums">{locs}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">analizadas</p>
      </div>

      <div className={danger}>
        <p className="text-xs font-medium uppercase tracking-wide text-danger-700 dark:text-danger-400 mb-1">
          ⚠ Irregulares
        </p>
        <p className="text-2xl font-semibold tabular-nums text-danger-600 dark:text-danger-400">{irr}</p>
        <p className="text-xs text-danger-400 dark:text-danger-500 mt-1">{pctIrr}% del total</p>
      </div>

      <div className={normal}>
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-1">
          Regulares
        </p>
        <p className="text-2xl font-semibold tabular-nums">{reg}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{pctReg}% del total</p>
      </div>

      <div className={normal}>
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-1">
          Intervenidas + Trámite
        </p>
        <p className="text-2xl font-semibold tabular-nums">{inv + tra}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          {inv} interv. / {tra} trám.
        </p>
      </div>
    </div>
  )
}
