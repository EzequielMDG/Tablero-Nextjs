import DashboardPageHeader from '@/components/dashboard/ui/DashboardPageHeader'
import TableroRegistral from '@/components/dashboard/tablero/TableroRegistral'

export const metadata = {
  title: 'Tablero Registral · Entidades Civiles',
}

export default function TableroPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <DashboardPageHeader
        title="Tablero de Situación Registral"
        subtitle="Entidades Civiles · Provincia de Corrientes · Dirección de Personas Jurídicas"
      />
      <div className="px-4 lg:px-6 xl:px-12 pb-6">
        <TableroRegistral />
      </div>
    </div>
  )
}
