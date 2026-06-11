import DashboardPageHeader from '@/components/dashboard/ui/DashboardPageHeader'
import TableroRegistral from '@/components/dashboard/tablero/TableroRegistral'

export const metadata = {
  title: 'Tablero Registral · Entidades Civiles',
}

export default function TableroPage() {
  return (
    <>
      <DashboardPageHeader
        title="Tablero de Situación Registral"
        subtitle="Entidades Civiles · Provincia de Corrientes · Dirección de Personas Jurídicas"
      />
      <div className="p-4 md:p-6">
        <TableroRegistral />
      </div>
    </>
  )
}
