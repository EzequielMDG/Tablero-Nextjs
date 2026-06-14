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

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4"> 

      <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
        <div className="flex items-center flex-wrap -mx-2">
          <div className="w-2/4 px-2">
            <p className="mb-2">Total relevadas</p>
            <h5 className="text-2xl mb-1 font-semibold">{total}</h5>
            <span className="flex text-sm items-center text-success-500">entidades</span>
          </div> 
        </div>
      </div>

      <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
        <div className="flex items-center flex-wrap -mx-2">
          <div className="w-2/4 px-2">
            <p className="mb-2">Localidades</p>
            <h5 className="text-2xl mb-1 font-semibold">{locs}</h5>
            <span className="flex text-sm items-center text-success-500">analizadas</span>
          </div> 
        </div>
      </div> 

      <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
        <div className="flex items-center flex-wrap -mx-2">
          <div className="w-2/4 px-2">
            <p className="mb-2">Irregulares</p>
            <h5 className="text-2xl mb-1 font-semibold">{irr}</h5>
            <span className="flex text-sm items-center text-danger-500">{pctIrr}% del total</span>
          </div> 
        </div>
      </div> 

      <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
        <div className="flex items-center flex-wrap -mx-2">
          <div className="w-2/4 px-2">
            <p className="mb-2">Regulares</p>
            <h5 className="text-2xl mb-1 font-semibold">{reg}</h5>
            <span className="flex text-sm items-center text-success-500">{pctReg}% del total</span>
          </div> 
        </div>
      </div>  

      <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
        <div className="flex items-center flex-wrap -mx-2">
          <div className="w-3/4 px-2">
            <p className="mb-2">Intervenidas + Trámite</p>
            <h5 className="text-2xl mb-1 font-semibold">{inv + tra}</h5>
            <span className="flex text-sm items-center text-success-500">{inv} intervenidas / {tra} en trámite</span>
          </div> 
        </div>
      </div>
    </div>
  )
}
